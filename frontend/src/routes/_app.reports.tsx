import { createFileRoute } from "@tanstack/react-router";
import { Truck, Users, Route as RouteIcon, Receipt, Fuel, Wrench, IndianRupee, Eye, Download, FileDown, Printer } from "lucide-react";
import { PageContainer } from "@/components/app/page-container";
import { SectionCard } from "@/components/app/section-card";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export const Route = createFileRoute("/_app/reports")({ component: ReportsPage });

const reports = [
  { icon: Truck, title: "Vehicle Report", desc: "Utilization, availability, cost per km, aging", tone: "primary" },
  { icon: Users, title: "Driver Report", desc: "Safety scores, hours, compliance, trip volume", tone: "success" },
  { icon: RouteIcon, title: "Trip Report", desc: "Route profitability, on-time delivery, exceptions", tone: "primary" },
  { icon: Receipt, title: "Expense Report", desc: "Categorized spend, approvals, reconciliation", tone: "warning" },
  { icon: Fuel, title: "Fuel Report", desc: "Consumption, mileage variance, top consumers", tone: "warning" },
  { icon: Wrench, title: "Maintenance Report", desc: "Downtime, cost by workshop, MTBF trends", tone: "danger" },
  { icon: IndianRupee, title: "Revenue Report", desc: "Client revenue, margins, receivables aging", tone: "success" },
] as const;

const toneMap: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-[oklch(0.68_0.16_155/0.15)] text-[color:var(--success)]",
  warning: "bg-[oklch(0.78_0.16_65/0.15)] text-[color:var(--warning)]",
  danger: "bg-destructive/10 text-destructive",
};

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { api } from "@/lib/api-client";
import { toast } from "sonner";

function ReportsPage() {
  const [viewData, setViewData] = useState<{ title: string; data: any[] } | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const fetchReportData = async (title: string) => {
    try {
      let data: any[] = [];
      switch (title) {
        case "Vehicle Report":
          data = await api.get<any>("/vehicles?limit=1000").then((res: any) => res.data || res);
          break;
        case "Driver Report":
          data = await api.get<any>("/drivers?limit=1000").then((res: any) => res.data || res);
          break;
        case "Trip Report":
          data = await api.get<any>("/trips?limit=1000").then((res: any) => res.data || res);
          break;
        case "Expense Report":
          data = await api.get<any>("/expenses?limit=1000").then((res: any) => res.data || res);
          break;
        case "Fuel Report":
          data = await api.get<any>("/fuel?limit=1000").then((res: any) => res.data || res);
          break;
        case "Maintenance Report":
          data = await api.get<any>("/maintenance?limit=1000").then((res: any) => res.data || res);
          break;
        case "Revenue Report":
          data = await api.get<any[]>("/dashboard/revenue-overview");
          break;
      }
      return Array.isArray(data) ? data : (data?.data || []);
    } catch (err: any) {
      toast.error(err.message || `Failed to fetch ${title}`);
      return null;
    }
  };

  const getHeaders = (data: any[]) => {
    if (!data || !data.length) return [];
    return Object.keys(data[0]).filter(k => typeof data[0][k] !== "object" || data[0][k] === null);
  };

  const handleView = async (title: string) => {
    setIsFetching(true);
    const data = await fetchReportData(title);
    setIsFetching(false);
    if (data && data.length > 0) {
      setViewData({ title, data });
    } else if (data && data.length === 0) {
      toast.info("No data available for this report.");
    }
  };

  const handleDownloadCSV = async (title: string) => {
    toast.info(`Preparing ${title} CSV...`);
    const data = await fetchReportData(title);
    if (!data || !data.length) return toast.info("No data available to export.");

    const headers = getHeaders(data);
    const csvRows = [headers.join(',')];

    for (const row of data) {
      const values = headers.map(header => {
        const val = row[header] === null || row[header] === undefined ? "" : String(row[header]);
        return `"${val.replace(/"/g, '""')}"`;
      });
      csvRows.push(values.join(','));
    }

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/ /g, "_")}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`${title} CSV downloaded successfully`);
  };

  const handlePrint = async (title: string) => {
    toast.info(`Preparing ${title} for Print/PDF...`);
    const data = await fetchReportData(title);
    if (!data || !data.length) return toast.info("No data available to print.");

    const headers = getHeaders(data);
    const html = `
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: sans-serif; padding: 20px; color: #18181b; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #e4e4e7; padding: 8px; text-align: left; }
            th { background-color: #f4f4f5; }
            h1 { font-size: 24px; margin-bottom: 4px; }
            p { font-size: 14px; color: #71717a; margin-top: 0; }
          </style>
        </head>
        <body>
          <h1>${title}</h1>
          <p>Generated on ${new Date().toLocaleString()}</p>
          <table>
            <thead>
              <tr>${headers.map(h => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${data.map(row => `
                <tr>
                  ${headers.map(h => {
                    const val = row[h] === null || row[h] === undefined ? "" : String(row[h]);
                    return `<td>${val}</td>`;
                  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
          <script>
            window.onload = () => { window.print(); }
          </script>
        </body>
      </html>
    `;
    
    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
    } else {
      toast.error("Popup blocker prevented printing. Please allow popups.");
    }
  };

  return (
    <PageContainer>
      <SectionCard title="Business reports" description="Generate, export and print operational and financial reports">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reports.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group flex flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className={`grid h-11 w-11 place-items-center rounded-xl ${toneMap[r.tone]}`}>
                <r.icon className="h-5 w-5" />
              </div>
              <div className="mt-4 text-base font-semibold tracking-tight">{r.title}</div>
              <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
                <Button size="sm" variant="outline" className="h-8" onClick={() => handleView(r.title)} disabled={isFetching}>
                  <Eye className="mr-1.5 h-3.5 w-3.5" />View
                </Button>
                <Button size="sm" variant="outline" className="h-8" onClick={() => handlePrint(r.title)} disabled={isFetching}>
                  <FileDown className="mr-1.5 h-3.5 w-3.5" />PDF
                </Button>
                <Button size="sm" variant="outline" className="h-8" onClick={() => handleDownloadCSV(r.title)} disabled={isFetching}>
                  <Download className="mr-1.5 h-3.5 w-3.5" />CSV
                </Button>
                <Button size="sm" variant="ghost" className="h-8" onClick={() => handlePrint(r.title)} disabled={isFetching}>
                  <Printer className="mr-1.5 h-3.5 w-3.5" />Print
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>

      <Dialog open={!!viewData} onOpenChange={(open) => !open && setViewData(null)}>
        <DialogContent className="max-w-5xl max-h-[85vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>{viewData?.title}</DialogTitle>
            <DialogDescription>Data preview for {viewData?.title?.toLowerCase()}</DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-auto border rounded-md mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  {viewData && getHeaders(viewData.data).map((h) => (
                    <TableHead key={h} className="whitespace-nowrap">{h}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {viewData?.data.map((row, i) => (
                  <TableRow key={i}>
                    {getHeaders(viewData.data).map((h) => (
                      <TableCell key={h} className="whitespace-nowrap">
                        {row[h] === null || row[h] === undefined ? "-" : String(row[h])}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}