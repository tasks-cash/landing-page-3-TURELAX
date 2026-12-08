/**
 * Seed (or update) a demo client with sample portal data.
 *
 *   CLIENT_EMAIL=owner@sana.miraaj.tech CLIENT_PASSWORD=1421998A pnpm run seed:client
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/icard";
const CLIENT_EMAIL = process.env.CLIENT_EMAIL || "owner@sana.miraaj.tech";
const CLIENT_PASSWORD = process.env.CLIENT_PASSWORD || "1421998A";
const CLIENT_NAME = process.env.CLIENT_NAME || "Lynda Marie Dempsey";

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["client", "admin", "team", "super_admin"], default: "client" },
    company: String,
    avatar: String,
    isActive: { type: Boolean, default: true },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

const ClientProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    phone: String,
    country: String,
    company: String,
    website: String,
    industry: String,
    companySize: String,
    billingContactName: String,
    billingEmail: String,
    taxId: String,
    preferredPaymentMethod: { type: String, default: "payoneer" },
    billingAddress: {
      line1: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    notificationPreferences: {
      projects: { type: Boolean, default: true },
      invoices: { type: Boolean, default: true },
      messages: { type: Boolean, default: true },
      support: { type: Boolean, default: true },
      payment: { type: Boolean, default: true },
      marketing: { type: Boolean, default: false },
    },
    status: { type: String, default: "Active" },
  },
  { timestamps: true }
);

const TaskSchema = new mongoose.Schema({ label: String, done: Boolean }, { _id: true });
const MilestoneSchema = new mongoose.Schema(
  { title: String, date: String, status: String, description: String },
  { _id: true }
);

const ProjectSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    service: String,
    description: String,
    status: { type: String, default: "development" },
    progress: { type: Number, default: 65 },
    deadline: String,
    startDate: String,
    budget: Number,
    team: [String],
    livePreviewUrl: String,
    tasks: [TaskSchema],
    milestones: [MilestoneSchema],
    timeline: [MilestoneSchema],
    notes: String,
    nextMilestone: String,
  },
  { timestamps: true }
);

const OrderSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
    service: String,
    pkg: String,
    amount: Number,
    status: { type: String, default: "in_progress" },
    paymentStatus: { type: String, default: "partial" },
    deliveryStatus: { type: String, default: "in_progress" },
    requirements: [String],
    timeline: [MilestoneSchema],
  },
  { timestamps: true }
);

const InvoiceSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    invoiceNumber: { type: String, unique: true },
    service: String,
    date: Date,
    dueDate: Date,
    amount: Number,
    status: String,
    items: [{ description: String, qty: Number, price: Number }],
  },
  { timestamps: true }
);

const PaymentSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    method: String,
    amount: Number,
    status: String,
    date: Date,
    txRef: String,
    transactionReference: String,
  },
  { timestamps: true }
);

const MessageSchema = new mongoose.Schema(
  {
    conversationId: String,
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    from: String,
    author: String,
    text: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const SupportTicketSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: String,
    priority: String,
    status: String,
    assignee: String,
    preview: String,
    replies: [{ from: String, author: String, text: String }],
  },
  { timestamps: true }
);

const NotificationSchema = new mongoose.Schema(
  {
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: String,
    title: String,
    description: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const ClientProfile = mongoose.models.ClientProfile || mongoose.model("ClientProfile", ClientProfileSchema);
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);
const Invoice = mongoose.models.Invoice || mongoose.model("Invoice", InvoiceSchema);
const Payment = mongoose.models.Payment || mongoose.model("Payment", PaymentSchema);
const Message = mongoose.models.Message || mongoose.model("Message", MessageSchema);
const SupportTicket = mongoose.models.SupportTicket || mongoose.model("SupportTicket", SupportTicketSchema);
const Notification = mongoose.models.Notification || mongoose.model("Notification", NotificationSchema);

try {
  await mongoose.connect(MONGODB_URI);
  const email = CLIENT_EMAIL.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(CLIENT_PASSWORD, 10);

  let user = await User.findOne({ email });
  if (user) {
    user.password = passwordHash;
    user.role = "client";
    user.name = CLIENT_NAME;
    user.company = "Tasks Cash LLC";
    user.isActive = true;
    await user.save();
    console.log(`Updated existing user "${email}"`);
  } else {
    user = await User.create({
      email,
      password: passwordHash,
      name: CLIENT_NAME,
      role: "client",
      company: "Tasks Cash LLC",
      isActive: true,
    });
    console.log(`Created client user "${email}"`);
  }

  await ClientProfile.findOneAndUpdate(
    { userId: user._id },
    {
      userId: user._id,
      phone: "+30 694 539 7988",
      country: "United States",
      company: "Tasks Cash LLC",
      website: "https://tasks.cash",
      industry: "Technology & Software",
      companySize: "11–50 employees",
      billingContactName: CLIENT_NAME,
      billingEmail: email,
      preferredPaymentMethod: "payoneer",
      billingAddress: {
        line1: "Orfeos 90",
        city: "Athens",
        state: "Greece",
        postalCode: "82801",
        country: "United States",
      },
      status: "Active",
    },
    { upsert: true, new: true }
  );

  const existingProjects = await Project.countDocuments({ clientId: user._id });
  if (existingProjects === 0) {
    const project = await Project.create({
      clientId: user._id,
      name: "E-Commerce Platform Redesign",
      service: "web-development",
      description: "Full redesign of the e-commerce platform with modern UI, payment integration, and admin dashboard.",
      status: "development",
      progress: 68,
      deadline: "Aug 15, 2026",
      startDate: "Mar 1, 2026",
      budget: 28500,
      team: ["Alex Carter", "Sarah Kim", "Mike Torres"],
      livePreviewUrl: "https://preview.example.com/ec-store",
      tasks: [
        { label: "Discovery & requirements", done: true },
        { label: "UI/UX design system", done: true },
        { label: "Frontend development", done: false },
        { label: "Payment integration", done: false },
        { label: "QA & launch", done: false },
      ],
      milestones: [
        { title: "Discovery Complete", date: "Mar 15, 2026", status: "done" },
        { title: "Design Approved", date: "Apr 20, 2026", status: "done" },
        { title: "Development Sprint 2", date: "Jun 10, 2026", status: "current" },
        { title: "Beta Launch", date: "Jul 30, 2026", status: "upcoming" },
      ],
      timeline: [
        { title: "Project kickoff", date: "Mar 1, 2026", status: "done" },
        { title: "Design phase complete", date: "Apr 20, 2026", status: "done" },
        { title: "Development in progress", date: "Jun 10, 2026", status: "current" },
      ],
      notes: "Client requested Stripe + Payoneer dual payment support.",
      nextMilestone: "Development Sprint 2",
    });

    await Order.create({
      clientId: user._id,
      projectId: project._id,
      service: "E-Commerce Platform Redesign",
      pkg: "Professional",
      amount: 28500,
      status: "in_progress",
      paymentStatus: "partial",
      deliveryStatus: "in_progress",
      requirements: ["Modern UI", "Stripe integration", "Admin dashboard"],
      timeline: [{ title: "Order accepted", date: "Mar 1, 2026", status: "done" }],
    });

    await Project.create({
      clientId: user._id,
      name: "Mobile App MVP",
      service: "mobile-apps",
      description: "Cross-platform mobile app for task management.",
      status: "planning",
      progress: 15,
      deadline: "Oct 1, 2026",
      startDate: "Jun 1, 2026",
      budget: 18000,
      team: ["Sarah Kim"],
      livePreviewUrl: "",
      tasks: [{ label: "Requirements gathering", done: true }],
      milestones: [{ title: "Scoping", date: "Jun 15, 2026", status: "current" }],
      nextMilestone: "Scoping",
    });

    await Invoice.create({
      clientId: user._id,
      invoiceNumber: `INV-${new Date().getFullYear()}-0001`,
      service: "E-Commerce Platform — Milestone 1",
      date: new Date(),
      dueDate: new Date(Date.now() + 14 * 86400000),
      amount: 9500,
      status: "pending",
      items: [{ description: "Discovery & Design Phase", qty: 1, price: 9500 }],
    });

    await Invoice.create({
      clientId: user._id,
      invoiceNumber: `INV-${new Date().getFullYear()}-0002`,
      service: "E-Commerce Platform — Milestone 2",
      date: new Date(Date.now() - 30 * 86400000),
      dueDate: new Date(Date.now() - 5 * 86400000),
      amount: 9500,
      status: "paid",
      items: [{ description: "Development Sprint 1", qty: 1, price: 9500 }],
    });

    await Payment.create({
      clientId: user._id,
      method: "payoneer",
      amount: 9500,
      status: "completed",
      date: new Date(Date.now() - 25 * 86400000),
      txRef: "PYN-2026-004821",
      transactionReference: "PYN-2026-004821",
    });

    const convId = `${user._id.toString()}-support`;
    await Message.create([
      {
        conversationId: convId,
        clientId: user._id,
        from: "team",
        author: "Alex Carter",
        text: "Hi Lynda! Your project kickoff is scheduled for Monday. Let us know if you have any questions.",
        read: false,
      },
      {
        conversationId: convId,
        clientId: user._id,
        from: "client",
        author: CLIENT_NAME,
        text: "Thanks Alex! Looking forward to it. I'll share the brand assets by EOD.",
        read: true,
      },
      {
        conversationId: convId,
        clientId: user._id,
        from: "team",
        author: "Sarah Kim",
        text: "Design mockups are ready for review in the project files section.",
        read: false,
      },
    ]);

    await SupportTicket.create({
      clientId: user._id,
      subject: "Payment method update request",
      priority: "medium",
      status: "open",
      assignee: "Support Team",
      preview: "I'd like to switch my preferred payment method to bank transfer.",
      replies: [
        {
          from: "client",
          author: CLIENT_NAME,
          text: "I'd like to switch my preferred payment method to bank transfer for upcoming invoices.",
        },
      ],
    });

    await Notification.create([
      {
        clientId: user._id,
        type: "project",
        title: "Development sprint started",
        description: "Sprint 2 for E-Commerce Platform has begun.",
        read: false,
      },
      {
        clientId: user._id,
        type: "invoice",
        title: "New invoice available",
        description: "Invoice INV-2026-0001 is ready for payment.",
        read: false,
      },
      {
        clientId: user._id,
        type: "message",
        title: "New message from Sarah Kim",
        description: "Design mockups are ready for review.",
        read: false,
      },
    ]);

    console.log("Created demo projects, orders, invoices, payments, messages, tickets, and notifications.");
  } else {
    console.log("Demo data already exists — skipped creating sample records.");
  }

  console.log(`\nClient seed complete. Login with:\n  Email: ${email}\n  Password: (value from CLIENT_PASSWORD env var)\n`);
} catch (err) {
  console.error("Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
