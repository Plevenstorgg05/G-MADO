import path from "node:path";

const prismaConfig = {
  schema: path.join("prisma", "schema.prisma"),
};

export default prismaConfig;
