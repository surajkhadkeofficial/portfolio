class RedoxChessEngine {
  private engine: Worker | null = null;
  private onMoveCallback: ((move: string) => void) | null = null;
  private _isReady = false;

  get isReady() {
    return this._isReady;
  }

  async init() {
    return new Promise<void>((resolve, reject) => {
      this.engine = new Worker("/redoxchess.js");

      this.engine.onerror = (err) => {
        if (!this._isReady) {
          reject(err);
        }
      };

      this.engine.onmessage = (event) => {
        const message = event.data;
        if (typeof message !== "string") return;

        if (message === "readyok") {
          this._isReady = true;
          resolve();
        } else if (message.startsWith("bestmove")) {
          const move = message.split(" ")[1];
          const callback = this.onMoveCallback;
          this.onMoveCallback = null;
          if (callback && move && move !== "(none)") {
            callback(move);
          }
        }
      };

      this.send("uci");
      this.send("isready");
    });
  }

  private send(command: string) {
    if (this.engine) {
      this.engine.postMessage(command);
    }
  }

  setPosition(fen: string) {
    this.send(`position fen ${fen}`);
  }

  getBestMove(onMove: (move: string) => void, depth = 15) {
    this.onMoveCallback = onMove;
    this.send(`go depth ${depth}`);
  }

  stop() {
    this.onMoveCallback = null;
    this.send("stop");
  }

  quit() {
    this.onMoveCallback = null;
    if (this.engine) {
      this.send("quit");
      this.engine.terminate();
      this.engine = null;
      this._isReady = false;
    }
  }
}

export default RedoxChessEngine;
