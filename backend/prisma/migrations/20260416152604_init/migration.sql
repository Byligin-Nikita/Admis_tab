-- CreateTable
CREATE TABLE "Entry" (
    "id" SERIAL NOT NULL,
    "theme" TEXT NOT NULL,
    "example" TEXT NOT NULL,
    "tool" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Entry_pkey" PRIMARY KEY ("id")
);
