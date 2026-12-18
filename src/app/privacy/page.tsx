import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
	title: "Privacy",
	description: "What Plinth keeps on your computer, what it sends to OpenPanel, Tally and Cloudflare, and how to turn it off.",
	path: "/privacy",
	keywords: ["Plinth privacy", "privacy policy", "telemetry", "diagnostic logs", "desktop app privacy"],
});

export default function PrivacyPage() {
	return (
		<Legal
			eyebrow="Privacy"
			title="Privacy policy"
			lede="Plinth is a free, open-source desktop app made by Waseem Anjum. This policy covers the app on Windows, macOS and Linux, and this website. Last updated December 18, 2026."
			path="/privacy"
		>
			<section>
				<h2>The short version</h2>
				<ul>
					<li>Your downloads, queue, history and settings stay on your computer.</li>
					<li>Plinth sends a small set of usage and crash events to OpenPanel, tied to a random install ID. This is on by default and you can turn it off in Settings.</li>
					<li>When you send feedback, what you type goes to Tally. After you submit, Plinth also uploads the end of its log file to a private Cloudflare R2 bucket. Those logs are deleted after 30 days.</li>
					<li>Plinth has no accounts or ads, and I don’t sell or share data beyond the services listed below.</li>
				</ul>
			</section>
			<section>
				<h2>What stays on your computer</h2>
				<ul>
					<li>Downloads, the queue, download history, playlists, settings and app logs are stored in the Plinth profile on your computer.</li>
					<li>Finished files are written only to the folder you choose.</li>
					<li>If you sign in to a site in the Explore tab, that site’s cookies stay in the Plinth profile. Plinth reads them only when a download fails in a way an account can fix, writes them to a temporary file for that download, and deletes the file afterwards. They are never sent to me. Signing out in Settings removes them.</li>
				</ul>
			</section>
			<section>
				<h2>Usage and crash events (OpenPanel)</h2>
				<p>What Plinth sends:</p>
				<ul>
					<li>A random install ID (a UUID) created on first launch. It isn’t linked to your name, email or any account, but it lets events from the same installation be grouped together.</li>
					<li>Device and app details: Plinth version, operating system and version, CPU architecture, CPU model name, your system language and the language you chose in Plinth.</li>
					<li>Events when something goes wrong: a failed video lookup or download (with a rough duration and size range and an error category), a failed setup of the components Plinth needs (yt-dlp, ffmpeg), and crashes (which part of the app stopped and why).</li>
					<li>Feedback events: that a feedback form was sent or failed to open, its report ID, whether the diagnostic log upload worked and how big it was, and a short error message if it failed.</li>
					<li>That a share link was copied.</li>
				</ul>
				<p>Plinth does not send video URLs, video titles, file names, file paths, file contents or account details to OpenPanel. Like any internet request, OpenPanel receives your IP address with each event and may use it to estimate a rough location; Plinth doesn’t send it as a separate field.</p>
				<p>Why: to find and fix failures and crashes, and to know which versions and systems are in use.</p>
				<p>Your choice: this is on by default. Turn it off in Settings under “Send anonymous usage stats”. When it’s off, Plinth sends no events to OpenPanel.</p>
				<p>How long: events stay in OpenPanel under its retention for my account. I don’t copy them anywhere else.</p>
			</section>
			<section>
				<h2>Feedback form (Tally)</h2>
				<p>The Feedback button opens a form hosted by Tally, so opening it connects to tally.so. The form asks what kind of feedback you’re sending, what happened, and optionally where in the app and a link. It doesn’t ask for your name or email. Your answers go to Tally, together with these details that Plinth adds:</p>
				<ul>
					<li>Plinth version, operating system and app language</li>
					<li>Your cookie setting and which site and step you were on</li>
					<li>A count of queue items by status (for example “done:3, failed:1”)</li>
					<li>The kind of the last error, if there was one</li>
					<li>A random report ID</li>
				</ul>
				<p>These added details contain no URLs or file names. Why: to read your feedback and match it to the diagnostic log below. How long: responses stay in Tally until I delete them, and I’ll delete yours if you ask.</p>
			</section>
			<section>
				<h2>Diagnostic log sent with feedback (Cloudflare)</h2>
				<p>After you submit the feedback form, Plinth automatically uploads the end of its log file (up to 1 MB before compression) to plinth.fabwaseem.com, which stores it in a private Cloudflare R2 bucket under the same report ID as your feedback. This happens only when you submit the form. It isn’t controlled by the usage stats setting.</p>
				<p>Before uploading, Plinth removes your user name from folder paths and blanks out token, key, password, session and cookie values in links. The log can still contain:</p>
				<ul>
					<li>Links to the videos and playlists you used, and some video titles</li>
					<li>Folder paths and file names (with your user name removed)</li>
					<li>Error messages from yt-dlp and ffmpeg</li>
					<li>App and system details</li>
				</ul>
				<p>Cloudflare receives your IP address with the upload, and the upload service uses it only to limit how often uploads can be sent. Only I can read these logs: the bucket is private and has no public download link. Each log is deleted automatically 30 days after upload.</p>
				<p>If you don’t want the log sent, don’t submit the form. You can open an issue on GitHub instead, and use “Save diagnostics file” in Plinth to look at your log before choosing what to share.</p>
			</section>
			<section>
				<h2>Downloads and updates</h2>
				<ul>
					<li>Videos are fetched by yt-dlp directly from the site you’re downloading from. They don’t pass through my servers.</li>
					<li>Plinth checks GitHub Releases for app updates and downloads yt-dlp from GitHub (or its SourceForge mirror). Those requests go straight to those services.</li>
				</ul>
			</section>
			<section>
				<h2>Services that process data for Plinth</h2>
				<ul>
					<li>OpenPanel: usage and crash events</li>
					<li>Tally: feedback forms</li>
					<li>Cloudflare: the website’s network, the diagnostic upload service (Workers) and storage (R2)</li>
					<li>GitHub: app downloads and update checks</li>
				</ul>
				<p>I don’t sell data, use it for advertising, or share it with anyone else.</p>
			</section>
			<section>
				<h2>This website</h2>
				<p>plinth.fabwaseem.com has no accounts, comments, checkout or tracking scripts, and sets no cookies of its own. Cloudflare and the hosting provider process standard request details (such as IP address and browser type) to deliver the page. Download links go to GitHub Releases.</p>
			</section>
			<section>
				<h2>Your choices</h2>
				<ul>
					<li>Turn off usage stats in Settings at any time.</li>
					<li>Skip the feedback form if you don’t want a log uploaded.</li>
					<li>To ask me to delete feedback or a diagnostic log sooner, open an issue on <a href="https://github.com/fabwaseem/plinth/issues">GitHub</a> with the date you sent it.</li>
				</ul>
			</section>
			<section>
				<h2>Children and changes</h2>
				<p>Plinth isn’t directed at children under 13. If this policy changes, I’ll update this page and the date at the top.</p>
			</section>
		</Legal>
	);
}
