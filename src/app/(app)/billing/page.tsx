import { PageHeader } from "@/components/ui/page-header";
import { BillingSummary } from "@/components/billing/billing-summary";
import { InvoiceTable } from "@/components/billing/invoice-table";
import { ConnectStripeButton } from "@/components/billing/connect-stripe-button";
import { NewInvoiceDialog } from "@/components/billing/new-invoice-dialog";
import { getBillingSummary, getInvoices, getPatients } from "@/lib/queries";

export default async function BillingPage() {
  const [summary, invoices, patients] = await Promise.all([getBillingSummary(), getInvoices(), getPatients()]);
  return (
    <div className="space-y-8">
      <PageHeader
        title="Billing & revenue"
        description="Live financials, invoice statuses, and links to payers."
        actions={
          <>
            <ConnectStripeButton />
            <NewInvoiceDialog patients={patients} />
          </>
        }
      />
      <BillingSummary summary={summary} />
      <InvoiceTable invoices={invoices} />
    </div>
  );
}
