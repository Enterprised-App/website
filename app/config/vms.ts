// Always-on servers, priced at AWS's own on-demand rate. Re-check against the AWS price list when you change anything here.
// Source: AWS EC2 price list for Asia Pacific (Mumbai), Linux, shared tenancy, on demand (effective 1 Dec 2026, file dated 24 Dec 2026).
// https://aws.amazon.com/ec2/pricing/on-demand/
export const VM_PRICES_CHECKED_ON = "26 December 2026";
export const VM_REGION = "Mumbai (ap-south-1)";
export const HOURS_PER_MONTH = 730;

export type Vm = { name: string; vcpu: number; ramGb: number; perHour: number; gpu?: number };

const stops = ["nano", "micro", "small", "medium", "large", "xlarge", "2xlarge", "4xlarge", "8xlarge", "12xlarge", "16xlarge", "24xlarge"];
/** The slider's tick label for a size: the part of the AWS name after the dot, shortened. */
export const stopOf = (name: string) => name.split(".")[1].replace("xlarge", "xl").replace("large", "lg").replace("medium", "med");
const vcpus = [2, 4, 8, 16, 32, 48, 64, 96];
const family = (prefix: string, gbPerVcpu: number, rates: number[]): Vm[] => rates.map((perHour, i) => ({ name: `${prefix}.${stops[4 + i]}`, vcpu: vcpus[i], ramGb: vcpus[i] * gbPerVcpu, perHour }));

/** The calculator's types. Every price is AWS's on-demand rate (US dollars an hour) from the price list named above. */
export const families: { id: string; label: string; note: string; vms: Vm[] }[] = [
	{ id: "light", label: "Lightweight", note: "Small and cheap, for light work with the odd spike: bots, small APIs, cron jobs, side projects.", vms: [
		{ name: "t3.nano", vcpu: 2, ramGb: 0.5, perHour: 0.0056 },
		{ name: "t3.micro", vcpu: 2, ramGb: 1, perHour: 0.0112 },
		{ name: "t3.small", vcpu: 2, ramGb: 2, perHour: 0.0224 },
		{ name: "t3.medium", vcpu: 2, ramGb: 4, perHour: 0.0448 },
		{ name: "t3.large", vcpu: 2, ramGb: 8, perHour: 0.0896 },
		{ name: "t3.xlarge", vcpu: 4, ramGb: 16, perHour: 0.1792 },
		{ name: "t3.2xlarge", vcpu: 8, ramGb: 32, perHour: 0.3584 },
	] },
	{ id: "arm", label: "Lightweight, ARM", note: "About half the price of Lightweight, on ARM processors. Your software has to run on ARM.", vms: [
		{ name: "t4g.nano", vcpu: 2, ramGb: 0.5, perHour: 0.0028 },
		{ name: "t4g.micro", vcpu: 2, ramGb: 1, perHour: 0.0056 },
		{ name: "t4g.small", vcpu: 2, ramGb: 2, perHour: 0.0112 },
		{ name: "t4g.medium", vcpu: 2, ramGb: 4, perHour: 0.0224 },
		{ name: "t4g.large", vcpu: 2, ramGb: 8, perHour: 0.0448 },
		{ name: "t4g.xlarge", vcpu: 4, ramGb: 16, perHour: 0.0896 },
		{ name: "t4g.2xlarge", vcpu: 8, ramGb: 32, perHour: 0.1792 },
	] },
	{ id: "general", label: "General purpose", note: "4 GB of memory for each vCPU. A good default for most backends.", vms: family("m7i", 4, [0.10605, 0.2121, 0.4242, 0.8484, 1.6968, 2.5452, 3.3936, 5.0904]) },
	{ id: "compute", label: "Compute", note: "2 GB for each vCPU, for busy CPUs: game servers, encoding, heavy APIs.", vms: family("c7i", 2, [0.08925, 0.1785, 0.357, 0.714, 1.428, 2.142, 2.856, 4.284]) },
	{ id: "memory", label: "Memory", note: "8 GB for each vCPU, for big datasets and caches.", vms: family("r6i", 8, [0.13, 0.26, 0.52, 1.04, 2.08, 3.12, 4.16, 6.24]) },
	{ id: "gpu", label: "Graphics (GPU)", note: "One GPU each, for graphics, game streaming, video and machine learning.", vms: [
		{ name: "g4dn.xlarge", vcpu: 4, ramGb: 16, perHour: 0.579, gpu: 1 },
		{ name: "g4dn.2xlarge", vcpu: 8, ramGb: 32, perHour: 0.828, gpu: 1 },
		{ name: "g4dn.4xlarge", vcpu: 16, ramGb: 64, perHour: 1.325, gpu: 1 },
		{ name: "g4dn.8xlarge", vcpu: 32, ramGb: 128, perHour: 2.395, gpu: 1 },
		{ name: "g4dn.16xlarge", vcpu: 64, ramGb: 256, perHour: 4.791, gpu: 1 },
	] },
];
/** The cheapest server, for "from" prices. */
export const cheapest = families[0].vms[0];

/** The smallest bare metal servers start at this many US dollars a month. Specs are on request. */
export const BARE_METAL_FROM_USD = 5;

/** A whole physical server, on demand. */
export const bareMetal: Vm[] = [
	{ name: "Large", vcpu: 96, ramGb: 384, perHour: 5.0904 },
	{ name: "Extra large", vcpu: 192, ramGb: 768, perHour: 10.1808 },
];

export const usdMoney = (v: number, digits = 2) => `$${v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
