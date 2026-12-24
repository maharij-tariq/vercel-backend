import { rateLimit } from 'express-rate-limit';
const base = {
  standardHeaders: true,
  legacyHeaders: false,
};
export const loginIpLimiter = rateLimit({
  ...base,
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  skipSuccessfulRequests: true,
  handler: (req, res) => {
    const resetTime = req.rateLimit?.resetTime ?? Date.now();
    const secondsLeft = Math.max(0, Math.ceil((resetTime - Date.now()) / 1000));
    const minutesLeft = Math.floor(secondsLeft / 60);
    const remSeconds = secondsLeft % 60;

    res.set("Cache-Control", "no-store");

    return res.status(429).send(`
      <h3>Too many failed attempts</h3>
      <p>Try again in <strong id="min">${minutesLeft}</strong> min <strong id="sec">${remSeconds}</strong> sec (<span id="totalSec">${secondsLeft}</span>s).</p>
      <script>
        let total = ${secondsLeft};
        const minEl = document.getElementById("min");
        const secEl = document.getElementById("sec");
        const totalEl = document.getElementById("totalSec");

        const timer = setInterval(() => {
          total = Math.max(0, total - 1);
          minEl.textContent = Math.floor(total / 60);
          secEl.textContent = total % 60;
          totalEl.textContent = total;

          if (total <= 0) {
            clearInterval(timer);
            window.location.href = "/api/auth/login";
          }
        }, 1000);
      </script>
    `);
  },
});