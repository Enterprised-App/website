// Always-on servers, priced at AWS's own on-demand rate. Re-check against the AWS price list when you change anything here.
// Source: AWS EC2 price list for Asia Pacific (Mumbai), Linux, shared tenancy, on demand (effective 1 Dec 2026, file dated 24 Dec 2026).
// https://aws.amazon.com/ec2/pricing/on-demand/
export const VM_PRICES_CHECKED_ON = "26 December 2026";
export const VM_REGION = "Mumbai (ap-south-1)";
export const HOURS_PER_MONTH = 730;

export type Vm = { name: string; vcpu: number; ramGb: number; perHour: number };

/** One slider stop per size. perHour is US dollars. The three families use the same sizes, so the slider keeps its place when you switch. */
const sizes = ["large", "xlarge", "2xlarge", "4xlarge", "8xlarge", "12xlarge", "16xlarge", "24xlarge"];
const vcpus = [2, 4, 8, 16, 32, 48, 64, 96];
const family = (prefix: string, gbPerVcpu: number, rates: number[]): Vm[] => sizes.map((z, i) => ({ name: `${prefix}.${z}`, vcpu: vcpus[i], ramGb: vcpus[i] * gbPerVcpu, perHour: rates[i] }));
export const families = [
	{ id: "general", label: "General purpose", note: "4 GB of memory for each vCPU", vms: family("m7i", 4, [0.10605, 0.2121, 0.4242, 0.8484, 1.6968, 2.5452, 3.3936, 5.0904]) },
	{ id: "compute", label: "Compute", note: "2 GB for each vCPU, for busy CPUs", vms: family("c7i", 2, [0.08925, 0.1785, 0.357, 0.714, 1.428, 2.142, 2.856, 4.284]) },
	{ id: "memory", label: "Memory", note: "8 GB for each vCPU, for big datasets", vms: family("r6i", 8, [0.13, 0.26, 0.52, 1.04, 2.08, 3.12, 4.16, 6.24]) },
] as const;
export const vms = families[0].vms;

/** The smallest bare metal servers start at this many US dollars a month. Specs are on request. */
export const BARE_METAL_FROM_USD = 5;

/** A whole physical server, on demand. */
export const bareMetal: Vm[] = [
	{ name: "Large", vcpu: 96, ramGb: 384, perHour: 5.0904 },
	{ name: "Extra large", vcpu: 192, ramGb: 768, perHour: 10.1808 },
];

export const usdMoney = (v: number, digits = 2) => `$${v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
