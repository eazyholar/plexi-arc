import { useMemo, useState } from "react";
import { usePrivy } from "@privy-io/react-auth";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Copy,
  CreditCard,
  History,
  LogOut,
  Menu,
  Search,
  Send,
  Settings,
  Shield,
  Wallet,
  X,
  CircleHelp,
  Download,
  Share2,
  ChartColumn,
} from "lucide-react";

type Page = "wallet" | "market" | "payments" | "history" | "send" | "receive";

type TokenCard = {
  name: string;
  symbol: string;
  price: string;
  change: string;
  positive: boolean;
  bars: number[];
};

const tokens: TokenCard[] = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: "$64,321.12",
    change: "+2.45%",
    positive: true,
    bars: [16, 28, 20, 42, 58, 50, 66],
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,452.88",
    change: "-0.12%",
    positive: false,
    bars: [52, 40, 50, 42, 24, 28, 20],
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: "$148.22",
    change: "+8.92%",
    positive: true,
    bars: [8, 18, 14, 34, 40, 54, 72],
  },
];

const quickContacts = [
  { name: "Uilian.eth", initials: "U" },
  { name: "Sasha.sol", initials: "S" },
  { name: "Dev_Team", initials: "D" },
  { name: "New", initials: "+" },
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/5 bg-[linear-gradient(135deg,rgba(20,33,74,0.92),rgba(6,17,43,0.96))] shadow-[0_20px_80px_rgba(13,23,63,0.35)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#040916] text-white relative overflow-hidden">
      <div className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-purple-400/18 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-[28rem] h-80 w-80 rounded-full bg-cyan-400/12 blur-3xl" />
      <div className="pointer-events-none absolute left-[28%] top-28 h-96 w-96 rounded-full bg-indigo-500/8 blur-3xl" />
      {children}
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <Shell>
      <div className="relative flex min-h-screen items-center justify-center px-6 py-10">
        <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full border border-fuchsia-300/40 shadow-[0_0_130px_rgba(189,147,255,0.5)]" />
        <div className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full border border-fuchsia-300/40 shadow-[0_0_130px_rgba(189,147,255,0.5)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,120,180,0.10),transparent_40%)]" />

        <div className="relative z-10 w-full max-w-[1100px] rounded-[36px] border border-white/5 bg-[linear-gradient(135deg,#08122d,#030c21)] px-6 py-12 md:px-12 shadow-[0_25px_100px_rgba(0,0,0,0.45)]">
          <div className="mx-auto flex max-w-[430px] flex-col items-center text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 shadow-[0_0_25px_rgba(140,99,255,0.35)]">
              <span className="text-2xl font-bold text-[#b89eff]">⌁</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-white">Plexi</h1>
            <p className="mt-1 text-sm uppercase tracking-[0.18em] text-white/50">
              Payment App on Arc
            </p>

            <Card className="mt-10 w-full p-7 text-left">
              <h2 className="text-4xl font-semibold tracking-tight text-white">Welcome back</h2>
              <p className="mt-3 text-white/55">
                Enter your details to access your secure terminal.
              </p>

              <div className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Email address
              </div>
              <div className="mt-2 rounded-xl border border-white/5 bg-black px-4 py-4 text-white/80">
                user@company.com
              </div>

              <button
                onClick={onLogin}
                className="mt-5 w-full rounded-xl bg-[linear-gradient(90deg,#c7b0ff,#8a5dff)] px-5 py-4 text-lg font-semibold text-[#371c77] transition hover:opacity-95"
              >
                Continue
              </button>

              <div className="mt-6 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/35">
                <div className="h-px flex-1 bg-white/8" />
                <span>or login with</span>
                <div className="h-px flex-1 bg-white/8" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-4 text-white/75">
                  Google
                </button>
                <button className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-4 text-white/75">
                  Passkey
                </button>
              </div>
            </Card>

            <div className="mt-8 text-sm text-white/55">
              Don&apos;t have an account? <span className="text-cyan-300">Contact sales</span>
            </div>
            <div className="mt-5 flex gap-6 text-xs uppercase tracking-[0.16em] text-white/35">
              <span>Privacy Policy</span>
              <span>Security</span>
              <span>Status</span>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Sidebar({
  activePage,
  setActivePage,
  logout,
  isMobileOpen,
  setIsMobileOpen,
}: {
  activePage: Page;
  setActivePage: (page: Page) => void;
  logout: () => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}) {
  const menu = [
    { key: "wallet" as Page, label: "Wallet", icon: Wallet },
    { key: "market" as Page, label: "Market", icon: ChartColumn },
    { key: "payments" as Page, label: "Payments", icon: CreditCard },
    { key: "history" as Page, label: "History", icon: History },
  ];

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/55 transition md:hidden",
          isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setIsMobileOpen(false)}
      />

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-screen w-[260px] flex-col border-r border-white/5 bg-[linear-gradient(180deg,#0b1530,#091227)] px-6 py-8 transition md:sticky md:z-10",
          isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between md:block">
          <div>
            <div className="text-4xl font-bold tracking-tight text-[#d5c1ff]">Plexi</div>
            <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/35">
              Institutional Grade
            </div>
          </div>
          <button className="md:hidden" onClick={() => setIsMobileOpen(false)}>
            <X className="text-white/70" />
          </button>
        </div>

        <div className="mt-10 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActivePage(item.key);
                  setIsMobileOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-4 py-4 text-left transition",
                  active
                    ? "bg-white/[0.06] text-white shadow-[inset_-2px_0_0_0_rgba(165,118,255,1)]"
                    : "text-white/45 hover:bg-white/[0.03] hover:text-white/75",
                )}
              >
                <Icon size={20} />
                <span className="text-lg">{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setActivePage("send")}
          className="mt-auto rounded-2xl bg-[linear-gradient(90deg,#c7b0ff,#9c72ff)] px-4 py-4 text-lg font-semibold text-[#3c2479] shadow-[0_0_30px_rgba(183,147,255,0.25)]"
        >
          New Transaction
        </button>

        <div className="mt-10 space-y-4 border-t border-white/5 pt-8 text-white/45">
          <button className="flex items-center gap-3 text-lg">
            <CircleHelp size={20} /> Support
          </button>
          <button onClick={logout} className="flex items-center gap-3 text-lg">
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

function Header({
  title,
  setActivePage,
  email,
  isMobile,
  onOpenMobile,
}: {
  title: string;
  setActivePage: (page: Page) => void;
  email: string;
  isMobile: boolean;
  onOpenMobile: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-[#061029]/90 px-4 py-4 backdrop-blur md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 md:gap-5">
          {isMobile ? (
            <button onClick={onOpenMobile} className="rounded-xl border border-white/10 p-2 text-white/80 md:hidden">
              <Menu size={20} />
            </button>
          ) : null}

          <div className="hidden text-[34px] font-semibold tracking-tight text-[#c6a8ff] lg:block">
            {title}
          </div>

          <div className="relative w-[180px] md:w-[320px] xl:w-[420px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              placeholder={title === "Send Assets" ? "Search transactions..." : "Search assets..."}
              className="w-full rounded-2xl border border-white/5 bg-black px-11 py-3 text-white/80 outline-none placeholder:text-white/25"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <button className="text-white/65"><Bell size={20} /></button>
          <button className="text-white/65"><Settings size={20} /></button>
          <button
            onClick={() => setActivePage("wallet")}
            className="hidden rounded-xl border border-[#7f5cff]/40 px-5 py-3 font-semibold text-[#c8b0ff] md:block"
          >
            Connect Wallet
          </button>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#ffc08c,#ff8b62)] text-lg font-bold text-[#1d1b1b]">
            P
          </div>
          <div className="hidden text-sm text-white/55 xl:block">{email}</div>
        </div>
      </div>
    </header>
  );
}

function DashboardPage({
  onSend,
  onReceive,
}: {
  onSend: () => void;
  onReceive: () => void;
}) {
  return (
    <div className="space-y-8 px-4 py-6 md:px-8">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
        <Card className="p-7 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-2xl text-white/65">Total Net Worth</div>
              <div className="mt-4 text-5xl font-bold tracking-tight text-white md:text-7xl">$142,850.42</div>
              <div className="mt-4 inline-flex items-center gap-3 text-base text-white/55">
                <span className="rounded-md bg-cyan-400/15 px-2 py-1 font-semibold text-cyan-300">+12.4%</span>
                past 24 hours
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm uppercase tracking-[0.18em] text-white/35">Profit</div>
              <div className="mt-2 text-2xl font-semibold text-cyan-300">+$1,204.00</div>
            </div>
          </div>

          <div className="mt-10 flex h-[220px] items-end gap-2 md:h-[260px]">
            {[42, 66, 50, 84, 112, 94, 138, 162, 146, 120, 94].map((bar, i) => (
              <div
                key={i}
                className={cn(
                  "w-full rounded-t-md",
                  i >= 7 ? "bg-cyan-400/35" : "bg-[#7a6fb4]",
                )}
                style={{ height: `${bar}px` }}
              />
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:grid-cols-1">
          <ActionTile icon={<Send size={28} />} label="Send" onClick={onSend} />
          <ActionTile icon={<ArrowDownLeft size={28} />} label="Receive" onClick={onReceive} />
          <ActionTile icon={<ArrowUpRight size={28} />} label="Swap" />
        </div>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-white">Token Tracker</h2>
          <p className="mt-2 text-xl text-white/50">Real-time market insights and your holding performance</p>
        </div>
        <button className="text-lg font-semibold text-cyan-300">View All Assets ↗</button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {tokens.map((token) => (
          <TokenTrackerCard key={token.symbol} token={token} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="p-8">
          <h3 className="text-4xl font-semibold tracking-tight">Recent Activity</h3>
          <div className="mt-8 space-y-7">
            <ActivityRow
              icon={<ArrowDownLeft size={20} />}
              iconClass="bg-cyan-400/15 text-cyan-300"
              title="Received Ethereum"
              subtitle="From: 0x4f...8a12"
              amount="+0.45 ETH"
              time="2 mins ago"
            />
            <ActivityRow
              icon={<ArrowUpRight size={20} />}
              iconClass="bg-purple-400/15 text-purple-300"
              title="Swapped BTC for SOL"
              subtitle="Tx: 9k...p3x9"
              amount="0.002 BTC"
              time="1 hour ago"
            />
          </div>
        </Card>

        <Card className="p-8">
          <h3 className="text-4xl font-semibold tracking-tight">Allocation</h3>
          <div className="mt-8 flex justify-center">
            <div className="flex h-56 w-56 items-center justify-center rounded-full border-[14px] border-cyan-300 text-center shadow-[inset_0_0_40px_rgba(85,215,255,0.08)]">
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/40">BTC</div>
                <div className="mt-2 text-5xl font-bold">75%</div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 text-lg text-white/65">
            <Legend color="bg-[#b89eff]" label="Bitcoin 75%" />
            <Legend color="bg-cyan-300" label="Ethereum 15%" />
            <Legend color="bg-pink-300" label="Solana 10%" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function ReceivePage({ address }: { address: string }) {
  return (
    <div className="space-y-6 px-4 py-6 md:px-8">
      <div>
        <h1 className="text-5xl font-bold tracking-tight text-[#c79eff] md:text-7xl">Receive Assets</h1>
        <p className="mt-3 max-w-2xl text-2xl text-white/55">
          Share your wallet details to receive payments on the Arc Network.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <Card className="p-8 md:p-10">
            <div className="flex justify-center">
              <div className="rounded-[26px] bg-white p-6 shadow-[0_0_40px_rgba(255,255,255,0.08)]">
                <div className="flex h-[280px] w-[280px] items-center justify-center rounded-[16px] bg-orange-500 text-center text-sm font-semibold text-black md:h-[340px] md:w-[340px]">
                  QR CODE PLACEHOLDER
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-black p-5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-white/45">Your Arc address</div>
              <div className="mt-3 break-all text-xl text-white/90">{address || "No wallet address yet"}</div>
              <button className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#17112a] px-4 py-3 font-semibold text-[#c8a6ff]">
                <Copy size={18} /> Copy
              </button>
            </div>
          </Card>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <button className="rounded-2xl bg-[linear-gradient(135deg,#122757,#0f1d42)] px-5 py-5 text-xl font-semibold text-white/85">
              <span className="inline-flex items-center gap-3"><Share2 size={20} /> Share Link</span>
            </button>
            <button className="rounded-2xl bg-[linear-gradient(135deg,#122757,#0f1d42)] px-5 py-5 text-xl font-semibold text-white/85">
              <span className="inline-flex items-center gap-3"><Download size={20} /> Export Details</span>
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <Card className="p-7">
            <div className="flex items-center gap-3 text-3xl font-semibold"><Shield className="text-cyan-300" /> Safety Verification</div>
            <div className="mt-7 space-y-6 text-white/60">
              <InfoRow title="Arc Network" text="This address supports your embedded wallet on Arc-compatible flows. Verify network before sending assets." />
              <InfoRow title="Direct Custody" text="Plexi generates a unique wallet for each signed-in user to improve payment flow and privacy." />
            </div>
          </Card>

          <Card className="p-7">
            <div className="text-sm uppercase tracking-[0.18em] text-white/35">Current Gas Estimates</div>
            <div className="mt-5 flex items-end justify-between">
              <div className="text-6xl font-bold">18 <span className="text-3xl text-cyan-300">Gwei</span></div>
              <div className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">Low Traffic</div>
            </div>
          </Card>

          <Card className="flex items-center justify-between p-6">
            <div>
              <div className="text-2xl font-semibold">Ethereum</div>
              <div className="text-white/45">ETH</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-semibold">$2,415.82</div>
              <div className="text-cyan-300">+2.4%</div>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-white/5 pt-8 text-white/35 md:flex-row md:items-center">
        <div>Verify the address on a hardware device if possible before sharing.</div>
        <div className="flex gap-6"><span>Support Center</span><span>Privacy Policy</span><span>Network Status</span></div>
      </div>
    </div>
  );
}

function SendPage() {
  const [amount, setAmount] = useState("0.00");
  const [recipient, setRecipient] = useState("");

  const keypad = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];

  return (
    <div className="space-y-6 px-4 py-6 md:px-8">
      <div>
        <h1 className="text-5xl font-bold tracking-tight text-[#c79eff] md:text-7xl">Send Assets</h1>
        <p className="mt-3 text-2xl text-white/55">
          Transfer digital assets securely across institutional networks.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <Card className="p-7 md:p-9">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Recipient Details</div>
          <div className="mt-5 flex items-center rounded-2xl bg-black px-5 py-5">
            <input
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Wallet address or ENS name"
              className="w-full bg-transparent text-xl outline-none placeholder:text-white/20"
            />
            <CreditCard className="text-white/35" />
          </div>

          <div className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">Amount to Send</div>
          <div className="mt-5 rounded-[26px] bg-black px-6 py-8 text-center">
            <div className="text-6xl font-bold tracking-tight text-white md:text-7xl">
              {amount} <span className="text-[#c79eff] text-4xl md:text-5xl">USDC</span>
            </div>
            <div className="mt-3 text-2xl text-white/50">$0.00 USD</div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {keypad.map((key) => (
              <button
                key={key}
                onClick={() => {
                  if (key === "⌫") {
                    setAmount((prev) => (prev.length <= 1 ? "0" : prev.slice(0, -1)));
                    return;
                  }
                  if (key === ".") {
                    if (amount.includes(".")) return;
                    setAmount((prev) => `${prev}.`);
                    return;
                  }
                  setAmount((prev) => (prev === "0" || prev === "0.00" ? key : `${prev}${key}`));
                }}
                className="rounded-2xl bg-transparent px-4 py-7 text-center text-4xl font-semibold text-white/85 transition hover:bg-white/[0.03]"
              >
                {key}
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-7">
            <h3 className="text-4xl font-semibold tracking-tight">Transaction Summary</h3>

            <div className="mt-6 rounded-2xl bg-white/[0.04] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-semibold">Plexi Mainnet</div>
                  <div className="text-white/45">Optimal routing active</div>
                </div>
                <ArrowUpRight className="text-white/40" />
              </div>
            </div>

            <div className="mt-8 space-y-5 text-xl text-white/65">
              <SummaryRow left="Network Fee" right="0.0004 ETH" sub="~ $0.85 USD" />
              <SummaryRow left="Estimated Time" right="< 30 Seconds" sub="Lightning route" cyan />
              <SummaryRow left="Slippage Tolerance" right="0.5% (Auto)" />
            </div>

            <div className="mt-6 rounded-2xl border border-purple-300/20 bg-purple-300/10 p-5 text-white/55">
              You are sending to an external wallet. Please ensure the address is correct as blockchain transactions are irreversible.
            </div>

            <button className="mt-8 w-full rounded-2xl bg-[linear-gradient(90deg,#c7b0ff,#9c72ff)] px-5 py-5 text-2xl font-semibold text-[#3a2478]">
              Confirm &amp; Send
            </button>

            <div className="mt-5 text-center text-lg text-white/55">Save as Recurring Payment</div>
          </Card>

          <Card className="p-6">
            <div className="text-sm uppercase tracking-[0.18em] text-white/35">Quick Send</div>
            <div className="mt-5 flex flex-wrap gap-4">
              {quickContacts.map((contact) => (
                <button key={contact.name} className="flex flex-col items-center gap-3 rounded-2xl bg-white/[0.03] px-4 py-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2b3669,#101a3f)] text-lg font-bold text-[#c7b0ff]">{contact.initials}</div>
                  <span className="text-sm text-white/70">{contact.name}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function HistoryPage() {
  return (
    <div className="px-4 py-6 md:px-8">
      <Card className="p-8">
        <h2 className="text-5xl font-bold tracking-tight">Transaction History</h2>
        <div className="mt-8 space-y-4">
          {[
            ["Received ETH", "+0.45 ETH", "2 mins ago"],
            ["Sent USDC", "-120.00 USDC", "18 mins ago"],
            ["Swapped BTC for SOL", "0.002 BTC", "1 hour ago"],
          ].map(([title, amount, time]) => (
            <div key={title} className="flex items-center justify-between rounded-2xl bg-white/[0.03] px-5 py-5">
              <div>
                <div className="text-2xl font-semibold">{title}</div>
                <div className="text-white/45">{time}</div>
              </div>
              <div className="text-xl font-semibold">{amount}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function MarketPage() {
  return (
    <div className="px-4 py-6 md:px-8">
      <Card className="p-8">
        <h2 className="text-5xl font-bold tracking-tight">Market</h2>
        <p className="mt-4 text-xl text-white/55">Token overview and charts go here.</p>
      </Card>
    </div>
  );
}

function PaymentsPage({ onSend, onReceive }: { onSend: () => void; onReceive: () => void }) {
  return (
    <div className="px-4 py-6 md:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ActionTile big icon={<Send size={30} />} label="Send Payment" onClick={onSend} />
        <ActionTile big icon={<ArrowDownLeft size={30} />} label="Receive Payment" onClick={onReceive} />
      </div>
    </div>
  );
}

function ActionTile({
  icon,
  label,
  onClick,
  big = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  big?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-[28px] border border-white/5 bg-[linear-gradient(135deg,#122657,#0c1a40)] p-7 text-left transition hover:-translate-y-0.5",
        big ? "min-h-[220px]" : "min-h-[170px]",
      )}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/8 text-[#c6a7ff]">{icon}</div>
      <div className="mt-8 text-4xl font-semibold tracking-tight">{label}</div>
    </button>
  );
}

function TokenTrackerCard({ token }: { token: TokenCard }) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-3xl font-semibold">{token.name}</div>
          <div className="text-white/45">{token.symbol}</div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-semibold">{token.price}</div>
          <div className={token.positive ? "text-cyan-300" : "text-pink-300"}>{token.change}</div>
        </div>
      </div>
      <div className="mt-8 flex h-20 items-end gap-2">
        {token.bars.map((bar, i) => (
          <div
            key={i}
            className={cn("w-full rounded-t-md", token.positive ? "bg-cyan-300/50" : "bg-pink-400/50")}
            style={{ height: `${bar}px` }}
          />
        ))}
      </div>
    </Card>
  );
}

function ActivityRow({
  icon,
  iconClass,
  title,
  subtitle,
  amount,
  time,
}: {
  icon: React.ReactNode;
  iconClass: string;
  title: string;
  subtitle: string;
  amount: string;
  time: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", iconClass)}>{icon}</div>
        <div>
          <div className="text-2xl font-medium">{title}</div>
          <div className="text-white/45">{subtitle}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-semibold text-cyan-300">{amount}</div>
        <div className="text-white/45">{time}</div>
      </div>
    </div>
  );
}

function SummaryRow({
  left,
  right,
  sub,
  cyan = false,
}: {
  left: string;
  right: string;
  sub?: string;
  cyan?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>{left}</div>
      <div className="text-right">
        <div className={cyan ? "font-semibold text-cyan-300" : "font-semibold text-white/85"}>{right}</div>
        {sub ? <div className="text-sm text-cyan-300/80">{sub}</div> : null}
      </div>
    </div>
  );
}

function InfoRow({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/12 text-cyan-300">
        <Shield size={20} />
      </div>
      <div>
        <div className="text-2xl font-semibold text-white/90">{title}</div>
        <div className="mt-2 leading-8">{text}</div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={cn("h-3 w-3 rounded-full", color)} />
      <span>{label}</span>
    </div>
  );
}

export default function App() {
  const { login, logout, authenticated, user, ready } = usePrivy();
  const [activePage, setActivePage] = useState<Page>("wallet");
  const [mobileOpen, setMobileOpen] = useState(false);

  const email = useMemo(() => {
    const maybeUser = user as unknown as {
      email?: { address?: string };
      wallet?: { address?: string };
      linkedAccounts?: Array<{ type?: string; address?: string }>;
    } | null;
    return maybeUser?.email?.address || "Signed in user";
  }, [user]);

  const walletAddress = useMemo(() => {
    const maybeUser = user as unknown as {
      wallet?: { address?: string };
      linkedAccounts?: Array<{ type?: string; address?: string }>;
    } | null;

    return (
      maybeUser?.wallet?.address ||
      maybeUser?.linkedAccounts?.find((account) => account.type === "wallet")?.address ||
      ""
    );
  }, [user]);

  if (!ready) {
    return (
      <Shell>
        <div className="flex min-h-screen items-center justify-center text-2xl text-white/65">Loading Plexi...</div>
      </Shell>
    );
  }

  if (!authenticated) {
    return <LoginScreen onLogin={() => login()} />;
  }

  const titleMap: Record<Page, string> = {
    wallet: "Wallet",
    market: "Market",
    payments: "Payments",
    history: "History",
    send: "Send Assets",
    receive: "Receive Assets",
  };

  return (
    <Shell>
      <div className="min-h-screen md:grid md:grid-cols-[260px_minmax(0,1fr)]">
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          logout={() => logout()}
          isMobileOpen={mobileOpen}
          setIsMobileOpen={setMobileOpen}
        />

        <main className="min-w-0">
          <Header
            title={titleMap[activePage]}
            setActivePage={setActivePage}
            email={email}
            isMobile={true}
            onOpenMobile={() => setMobileOpen(true)}
          />

          {activePage === "wallet" && (
            <DashboardPage onSend={() => setActivePage("send")} onReceive={() => setActivePage("receive")} />
          )}
          {activePage === "market" && <MarketPage />}
          {activePage === "payments" && (
            <PaymentsPage onSend={() => setActivePage("send")} onReceive={() => setActivePage("receive")} />
          )}
          {activePage === "history" && <HistoryPage />}
          {activePage === "send" && <SendPage />}
          {activePage === "receive" && <ReceivePage address={walletAddress} />}
        </main>
      </div>
    </Shell>
  );
}
