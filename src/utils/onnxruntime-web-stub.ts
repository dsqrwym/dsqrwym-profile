/**
 * Build-time stand-in for `onnxruntime-web/webgpu`.
 *
 * The site ships precompiled depth maps (`pnpm depth-maps`), so visitors never
 * run live depth estimation. Bundling the real runtime drags a 27 MiB wasm
 * binary into `dist`, which Cloudflare Pages rejects (25 MiB per-file limit).
 * Astro aliases `onnxruntime-web` here instead; every parallax image therefore
 * must be given a `src-depth` map.
 */
export const env: {
	webgpu: { adapter: unknown; device?: Promise<unknown> };
	wasm: { numThreads: number; wasmPaths?: string };
} = {
	webgpu: { adapter: undefined },
	wasm: { numThreads: 1 },
};

export class Tensor {
	constructor() {
		throw new Error(
			"onnxruntime-web is not bundled. Run `pnpm depth-maps` to precompile depth maps.",
		);
	}
}

export const InferenceSession = {
	async create(): Promise<never> {
		throw new Error(
			"onnxruntime-web is not bundled. Run `pnpm depth-maps` to precompile depth maps.",
		);
	},
};

export default { env, Tensor, InferenceSession };
