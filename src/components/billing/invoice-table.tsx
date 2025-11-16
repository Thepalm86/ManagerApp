'use client';

import { format } from "date-fns";
import type { Invoice } from "@/types";
import { currencyFormatter } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const statusClasses: Record<string, string> = {
  paid: "bg-success/15 text-success",
  pending: "bg-warning/15 text-warning",
  overdue: "bg-destructive/15 text-destructive",
};

import { useToast } from "@/components/ui/toast";

type Props = {
  invoices: Invoice[];
};

export function InvoiceTable({ invoices }: Props) {
  const toast = useToast();

  const downloadInvoice = (invoiceId: string) => {
    const invoice = invoices.find((entry) => entry.id === invoiceId);
    if (!invoice) return;
    const blob = new Blob([JSON.stringify(invoice, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${invoice.id}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast({
      intent: "success",
      title: "Invoice exported",
      description: `${invoice.id} downloaded.`,
    });
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="border-border/60">
            <TableHead>Invoice</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Issued</TableHead>
            <TableHead>Due</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id} className="border-border/40">
              <TableCell className="font-semibold">{invoice.id}</TableCell>
              <TableCell>{invoice.patientName}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {format(new Date(invoice.issuedOn), "MMM d")}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {format(new Date(invoice.dueOn), "MMM d")}
              </TableCell>
              <TableCell>{currencyFormatter.format(invoice.amount)}</TableCell>
              <TableCell>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[invoice.status] ?? ""}`}>
                  {invoice.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm" onClick={() => downloadInvoice(invoice.id)}>
                  Download
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {invoices.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} className="py-6 text-center text-sm text-muted-foreground">
                No invoices have been issued yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
