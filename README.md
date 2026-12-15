# Split Verdict

[Watch the captioned walkthrough](https://whatever0148-cmd.github.io/SplitVerdict/demo.mp4) · [Open the live demo](https://whatever0148-cmd.github.io/SplitVerdict/)

Team A resolves 83% of tickets. Team B resolves 43%. Which team should train the other? Open index.html and click Same mix before you answer.

A handled 90 routine tickets, B only 20. B did better on both routine and complex cases. If both teams handled 55% routine and 45% complex work, A would resolve 58.50% and B 65.75%. This is a constructed example of Simpson's paradox.

## Run
Open index.html locally. No installation, network or account required. Run `node test.mjs` from this folder with a current Node.js installation. The tests run the embedded application logic and handlers against a minimal simulated document. The same mix comparison was checked in Chrome. Screen reader output and actual file downloads remain unverified for this revision.

## Bring your own data
Use the sample CSV header, then one row per mutually exclusive segment. A and B need the same success definition. Paste counts, press Check counts and download the comparison. The tool assumes higher rates are better, uses exact count comparisons before rounding and supports quoted labels. Small samples can be unstable. The adjustment gives a descriptive comparison, not evidence of causality.

## A second example

Change B’s routine successes from 19 to 18 and check the counts again. The routine segment now ties at 90%. The strict reversal disappears.
I built this for people deciding what to do with a dashboard headline. You can challenge the ranking, see the counts behind it and bring the evidence to a meeting without uploading a customer file. The example is synthetic. Codex generated the application, tests and draft text. No third party libraries or datasets.


## CSV format

1. Select **Download sample CSV** for a template. Keep the columns in this order.
2. Replace the examples with one row per segment. Save as UTF8 CSV.
3. Select **Load CSV** or paste the text and select **Check counts**.
4. Select **Download findings** for a text report with both views and the input counts. Select **Download counts CSV** for a reusable table.

```csv
segment,a_success,a_total,b_success,b_total
Routine,81,90,19,20
Complex,2,10,24,80
```

Files may contain up to 100,000 bytes and 1 to 100 data rows. Use distinct names ignoring case. Quote names containing commas and double any embedded quotes. Each row must fit on one line. Control characters and names beginning with an equals sign, plus sign, minus sign or at sign are rejected. Counts must be whole numbers. Each total must be between 1 and 1,000,000 and each success count between zero and its total.

After an error the chart retains the last valid comparison. Correct the input and select **Check counts** or **Restore sample** to enable exports again. Nothing is sent to a server. Downloaded files contain the supplied data.

## Method and limitations

Observed divides each team's total successes by its total cases. Same mix multiplies each segment rate by its share of all cases across both teams and sums those contributions. The headline follows the selected view. A strict reversal requires one observed leader and the opposite leader in every segment. Any segment tie rules it out.

Labels show two decimal places. Exact comparisons can distinguish rates that look identical when rounded. The pooled mix is one possible reference population. Results depend on the chosen segments and do not account for missing cases, uncertainty or differences within segments. Use a modern browser with JavaScript and BigInt enabled.

## Walkthrough credits

The clip uses the app’s own sample data, English captions, Google Gemini text to speech and original instrumental audio. Codex assisted with the script and production.
