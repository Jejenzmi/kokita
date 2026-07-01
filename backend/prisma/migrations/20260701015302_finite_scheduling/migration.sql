-- AlterTable
ALTER TABLE "WorkCenter" ADD COLUMN     "efficiency" INTEGER NOT NULL DEFAULT 100,
ADD COLUMN     "minsPerShift" INTEGER NOT NULL DEFAULT 480,
ADD COLUMN     "shiftStartHour" INTEGER NOT NULL DEFAULT 7,
ADD COLUMN     "shiftsPerDay" INTEGER NOT NULL DEFAULT 1;

-- AlterTable
ALTER TABLE "WorkOrderOperation" ADD COLUMN     "scheduledEnd" TIMESTAMP(3),
ADD COLUMN     "scheduledStart" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Holiday" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Holiday_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Holiday_date_key" ON "Holiday"("date");
