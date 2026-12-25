/**
 * Level 4 exports contain very quiet stereo AAC audio. Route the existing
 * video audio through calibrated gain and a peak compressor, not a second
 * audio element, so picture and sound stay in sync.
 */
type Graph = {
  source: MediaElementAudioSourceNode;
  boost: GainNode;
  compressor: DynamicsCompressorNode;
  limiter: WaveShaperNode;
  output: GainNode;
  connected: boolean;
};

export class CinematicAudioBoost {
  private context: AudioContext | null = null;
  private graphs = new WeakMap<HTMLVideoElement, Graph>();
  private active: { video: HTMLVideoElement; graph: Graph } | null = null;
  private disposalTimer: ReturnType<typeof setTimeout> | null = null;

  prepare(video: HTMLVideoElement, gainDb: number, muted: boolean): AudioContext | null {
    if (this.disposalTimer !== null) {
      clearTimeout(this.disposalTimer);
      this.disposalTimer = null;
    }
    try {
      if (!this.context) {
        const Context = window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Context) return null;
        this.context = new Context();
      }
      const context = this.context;
      if (this.active && this.active.video !== video) this.disconnect();
      let graph = this.graphs.get(video);
      if (!graph) {
        const boost = context.createGain();
        const compressor = context.createDynamicsCompressor();
        compressor.threshold.value = -14;
        compressor.knee.value = 10;
        compressor.ratio.value = 20;
        compressor.attack.value = 0.003;
        compressor.release.value = 0.2;
        // Bound any short transient that gets past the compressor's attack.
        // The smooth knee leaves normal-range samples unchanged.
        const limiter = context.createWaveShaper();
        const curve = new Float32Array(2049);
        for (let i = 0; i < curve.length; i++) {
          const x = (i / (curve.length - 1)) * 2 - 1;
          const abs = Math.abs(x);
          curve[i] = abs <= 0.8 ? x : Math.sign(x) * (0.8 + 0.15 * Math.tanh((abs - 0.8) / 0.15));
        }
        limiter.curve = curve;
        limiter.oversample = '2x';
        const output = context.createGain();
        const source = context.createMediaElementSource(video);
        graph = { source, boost, compressor, limiter, output, connected: false };
        this.graphs.set(video, graph);
      }
      graph.boost.gain.value = Math.pow(10, gainDb / 20);
      graph.output.gain.value = muted ? 0 : 0.8;
      if (!graph.connected) {
        graph.source.connect(graph.boost);
        graph.boost.connect(graph.compressor);
        graph.compressor.connect(graph.limiter);
        graph.limiter.connect(graph.output);
        graph.output.connect(context.destination);
        graph.connected = true;
      }
      this.active = { video, graph };
      return context;
    } catch (error) {
      console.warn('Cinematic audio enhancement unavailable; using native audio when possible.', error);
      return null;
    }
  }

  setMuted(muted: boolean) {
    if (this.active) this.active.graph.output.gain.value = muted ? 0 : 0.8;
  }

  disconnect(video?: HTMLVideoElement) {
    if (!this.active || (video && this.active.video !== video)) return;
    const { graph } = this.active;
    graph.source.disconnect();
    graph.boost.disconnect();
    graph.compressor.disconnect();
    graph.limiter.disconnect();
    graph.output.disconnect();
    graph.connected = false;
    this.active = null;
  }

  // Delay disposal by one task to support React StrictMode's immediate
  // cleanup/setup cycle; creating a second source for the same video fails.
  disposeLater() {
    this.disconnect();
    if (this.disposalTimer !== null) clearTimeout(this.disposalTimer);
    this.disposalTimer = setTimeout(() => {
      this.disposalTimer = null;
      const context = this.context;
      this.context = null;
      this.graphs = new WeakMap();
      if (context && context.state !== 'closed') void context.close().catch(() => {});
    }, 0);
  }
}
