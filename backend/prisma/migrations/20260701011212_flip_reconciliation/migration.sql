-- AlterTable
ALTER TABLE "Invoice" ADD COLUMN     "flipBillId" TEXT,
ADD COLUMN     "flipLinkUrl" TEXT;

-- CreateIndex
CREATE INDEX "Invoice_flipBillId_idx" ON "Invoice"("flipBillId");
