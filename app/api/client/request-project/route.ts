import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongodb";
import { User } from "@/lib/models/User";
import { ClientProfile } from "@/lib/models/ClientProfile";
import { Project } from "@/lib/models/Project";
import { Order } from "@/lib/models/Order";
import { hashPassword } from "@/lib/auth/password";
import { createSessionResponse } from "@/lib/auth/set-session-cookie";
import { parseJsonBody, validateEmail, validatePassword, isNonEmptyString } from "@/lib/api/validate";
import { badRequest, handleApiError, serviceUnavailable } from "@/lib/api/errors";
import { createNotification } from "@/lib/services/notifications";
import { formatDate } from "@/lib/utils/format";

export async function POST(req: Request) {
  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) return badRequest("Invalid request body");

  const email = validateEmail(body.email);
  const password = validatePassword(body.password);
  const name = isNonEmptyString(body.name) ? body.name.trim() : null;
  const service = isNonEmptyString(body.service) ? body.service.trim() : null;
  const description = isNonEmptyString(body.description) ? body.description.trim() : null;

  if (!email || !password || !name || !service || !description) {
    return badRequest("Name, email, password, service, and project description are required");
  }

  if (body.confirmPassword && body.password !== body.confirmPassword) {
    return badRequest("Passwords do not match");
  }

  try {
    await connectDB();
  } catch {
    return serviceUnavailable();
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let user = await User.findOne({ email }).session(session);
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      const passwordHash = await hashPassword(password);
      user = await User.create(
        [
          {
            email,
            password: passwordHash,
            name,
            role: "client",
            company: isNonEmptyString(body.company) ? body.company.trim() : undefined,
            isActive: true,
          },
        ],
        { session }
      ).then((docs) => docs[0]);

      await ClientProfile.create(
        [
          {
            userId: user._id,
            phone: isNonEmptyString(body.phone) ? body.phone.trim() : "",
            country: isNonEmptyString(body.country) ? body.country.trim() : "",
            company: isNonEmptyString(body.company) ? body.company.trim() : "",
            status: "Active",
          },
        ],
        { session }
      );
    } else {
      await session.abortTransaction();
      return badRequest("An account already exists with this email. Please login to continue.");
    }

    const projectName = `${service.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} Project`;
    const deadline = isNonEmptyString(body.deadline) ? body.deadline : "";
    const budgetRange = isNonEmptyString(body.budget) ? body.budget : "";

    const project = await Project.create(
      [
        {
          clientId: user._id,
          name: projectName,
          service,
          description,
          status: "planning",
          progress: 5,
          deadline,
          startDate: formatDate(new Date()),
          budgetRange,
          budget: 0,
          team: ["Project Manager"],
          milestones: [
            {
              title: "Request Received",
              date: formatDate(new Date()),
              status: "done",
              description: "Your project request has been submitted.",
            },
            {
              title: "Scoping & Quote",
              date: "",
              status: "current",
              description: "Our team is reviewing your requirements.",
            },
          ],
          timeline: [
            {
              title: "Request Received",
              date: formatDate(new Date()),
              status: "done",
            },
          ],
          notes: description,
          nextMilestone: "Scoping & Quote",
        },
      ],
      { session }
    ).then((docs) => docs[0]);

    await Order.create(
      [
        {
          clientId: user._id,
          projectId: project._id,
          service: projectName,
          pkg: budgetRange || "Custom",
          amount: 0,
          status: "pending",
          paymentStatus: "unpaid",
          deliveryStatus: "not_started",
          requirements: [description],
          timeline: [
            {
              title: "Order Created",
              date: formatDate(new Date()),
              status: "done",
            },
          ],
        },
      ],
      { session }
    );

    await createNotification(
      user._id,
      "project",
      "Project request received",
      `Your request for ${projectName} has been submitted.`,
      project._id.toString()
    );

    await session.commitTransaction();

    return createSessionResponse(
      {
        sub: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
      },
      {
        ok: true,
        redirectTo: "/client/dashboard",
        isNewUser,
        projectId: project._id.toString(),
        user: { name: user.name, email: user.email, role: user.role },
      }
    );
  } catch (error) {
    await session.abortTransaction();
    return handleApiError(error);
  } finally {
    session.endSession();
  }
}
