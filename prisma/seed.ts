import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create default admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@proposalpilot.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@proposalpilot.com",
      role: "ADMIN",
      onboarded: true,
      subscription: {
        create: {
          plan: "AGENCY",
          status: "ACTIVE",
        },
      },
    },
  });
  console.log("Admin user:", admin.email);

  // Create public templates
  const templates = [
    {
      name: "Web Development Project",
      description: "Standard web development proposal template",
      category: "Web Development",
      isPublic: true,
      content: {
        executiveSummary: "We are excited to present this web development proposal for your project.",
      },
    },
    {
      name: "Brand Identity Design",
      description: "Complete branding and identity proposal",
      category: "Design",
      isPublic: true,
      content: {
        executiveSummary: "We are thrilled to present this brand identity proposal.",
      },
    },
    {
      name: "Digital Marketing Campaign",
      description: "Comprehensive digital marketing proposal",
      category: "Marketing",
      isPublic: true,
      content: {
        executiveSummary: "We are pleased to present this digital marketing proposal.",
      },
    },
  ];

  for (const template of templates) {
    await prisma.template.upsert({
      where: { id: `template-${template.category.toLowerCase().replace(/\s/g, "-")}` },
      update: {},
      create: {
        id: `template-${template.category.toLowerCase().replace(/\s/g, "-")}`,
        ...template,
      },
    });
  }
  console.log("Default templates created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
