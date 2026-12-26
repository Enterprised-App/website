// Always-on servers, priced at AWS's own on-demand rate. Re-check against the AWS price list when you change anything here.
// Source: AWS EC2 price list for Asia Pacific (Mumbai), Linux, shared tenancy, on demand (effective 1 Dec 2026, file dated 24 Dec 2026).
// https://aws.amazon.com/ec2/pricing/on-demand/
export const VM_PRICES_CHECKED_ON = "26 December 2026";
export const VM_REGION = "Mumbai (ap-south-1)";
export const HOURS_PER_MONTH = 730;

export type Vm = { name: string; vcpu: number; ramGb: number; perHour: number };

/** General purpose, one step per slider stop. perHour is US dollars. */
export const vms: Vm[] = [
	{ name: "m7i.large", vcpu: 2, ramGb: 8, perHour: 0.10605 },
	{ name: "m7i.xlarge", vcpu: 4, ramGb: 16, perHour: 0.2121 },
	{ name: "m7i.2xlarge", vcpu: 8, ramGb: 32, perHour: 0.4242 },
	{ name: "m7i.4xlarge", vcpu: 16, ramGb: 64, perHour: 0.8484 },
	{ name: "m7i.8xlarge", vcpu: 32, ramGb: 128, perHour: 1.6968 },
	{ name: "m7i.12xlarge", vcpu: 48, ramGb: 192, perHour: 2.5452 },
	{ name: "m7i.16xlarge", vcpu: 64, ramGb: 256, perHour: 3.3936 },
	{ name: "m7i.24xlarge", vcpu: 96, ramGb: 384, perHour: 5.0904 },
];

/** A whole physical server, on demand. */
export const bareMetal: Vm[] = [
	{ name: "m7i.metal-24xl", vcpu: 96, ramGb: 384, perHour: 5.0904 },
	{ name: "m7i.metal-48xl", vcpu: 192, ramGb: 768, perHour: 10.1808 },
];

export const usdMoney = (v: number) => `$${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
