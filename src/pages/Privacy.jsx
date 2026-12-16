import { clarityConfigured } from '../lib/clarity'
import { PageHero } from '../components/UI'
import GuestPrivacy from '../components/GuestPrivacy'
import {ReviewPrivacy} from '../components/GameReviews'
export default function Privacy() {
return <><PageHero number="INFORMATION" eyebrow="SMARTXAPP STUDIO" title="Privacy Policy" accent="" description="Privacy information for our Google Play applications and this website." />
<section className="container legal-copy">
<p><strong>SmartXApp Studio</strong></p>
<p>Last Updated: December 16, 2026</p>
<p>SmartXApp Studio (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy. This Privacy Policy explains how information may be collected, used, and shared when you use our mobile applications published on Google Play.</p>
<p>This policy applies to all our applications, including games, puzzle games, card games, board games, dice games, wallpaper applications, and future applications published by SmartXApp Studio.</p>
<h2>1. Information We Collect</h2>
<p>Depending on the application and its features, we or our third-party service providers may process:</p>
<ul><li>Device information and operating system details.</li><li>Advertising identifiers.</li><li>App usage and interaction information.</li><li>Crash reports and diagnostic information.</li><li>Information voluntarily provided through support requests or app features.</li></ul>
<p>The information collected may vary between applications.</p>
<h2>2. How We Use Information</h2>
<p>Information may be used to:</p>
<ul><li>Provide and maintain application features.</li><li>Improve app performance and user experience.</li><li>Fix technical issues and crashes.</li><li>Display and measure advertisements.</li><li>Understand application usage.</li><li>Maintain security and prevent misuse.</li><li>Respond to user requests.</li></ul>

<h2>3. Advertising and Third-Party Services</h2>
<p>Some applications may use third-party services such as Google AdMob for advertisements and Google Firebase or similar services for analytics and crash reporting.</p>
<p>These providers may process device information, advertising identifiers, usage information, and other technical data according to their own privacy policies.</p>

<p>Google Privacy Policy: <a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a></p>
<h2>4. Data Sharing</h2>
<p>We do not sell users' personal information.</p>
<p>Information may be shared with service providers when necessary for advertising, analytics, app functionality, security, or legal compliance.</p>


<h2>5. Data Security</h2>
<p>We take reasonable measures to protect information against unauthorized access, misuse, or disclosure. However, no electronic storage or transmission method is completely secure.</p>


<h2>6. Data Retention and Deletion</h2>
<p>Information is retained only for as long as reasonably necessary for the purposes described in this policy or as required by law.</p>
<p>Users may contact us to request access to or deletion of their personal information, subject to applicable legal requirements.</p>
<p>Where an application supports account creation, applicable account deletion options will be provided.</p>


<h2>7. Children's Privacy</h2>
<p>We take children's privacy seriously and follow applicable children's privacy laws and Google Play policies.</p>
<p>Our applications use appropriate data collection and advertising practices based on their intended audience.</p>
<p>If you believe a child has provided personal information inappropriately, please contact us.</p>


<h2>8. Permissions</h2>
<p>Some applications may request permissions to provide specific features. Permissions vary depending on the application. Users can review and manage permissions through their device settings.</p>


<h2>9. Third-Party Links</h2>
<p>Our applications may contain links to third-party websites or services. We are not responsible for their privacy practices. Users should review their respective privacy policies.</p>


<h2>10. Changes to This Policy</h2>
<p>We may update this Privacy Policy from time to time. Changes will be published on this page with an updated revision date.</p>


<h2>11. Contact Us</h2>
<p>For privacy-related questions or requests, contact us:</p>


<p>Developer Name: SmartXApp Studio<br />Email: <a href="mailto:ayush501garg@gmail.com">ayush501garg@gmail.com</a><br />Platform: Google Play Store</p>
<p>© 2026 SmartXApp Studio. All Rights Reserved.</p>
<hr /><h2>Additional website privacy information</h2>
<h2>Browser game progress</h2><p>Our browser games store progress, scores and settings locally using browser storage. These saves stay on the device and browser profile used to play. Clearing site data removes the saved progress. The browser game does not require an account.</p><h2>Project inquiries</h2><p>When you submit the Contact Us form, your name, email, optional company and phone number, selected services, budget, and project details are sent to the SmartXApp Studio server and stored in its MongoDB database. Authorized administrators can review these details and use them to respond to your inquiry.</p><h2>Portfolio images</h2><p>Images uploaded by the site administrator are stored in the website’s configured image storage. Published project images and descriptions can be viewed publicly.</p><h2>Blog articles</h2><p>Articles and cover images published by the administrator are publicly available. Draft articles are available only through authenticated administrator access. Article content, categories and publication details are stored in the website database.</p><h2>Administrator sessions</h2><p>Signing into the admin panel creates an HTTP-only session cookie for administrator access. Sessions expire after eight hours and can be ended by signing out. This cookie is not used for advertising.</p><h2>Website analytics</h2><p>We use Google Analytics to understand visits to our public website. It uses cookies and collects information such as pages visited, browser and device details, and approximate location. Google signals and advertising personalization are disabled. We do not send contact form contents or track admin pages.</p>{clarityConfigured&&<><h2>Microsoft Clarity</h2><p>We use Microsoft Clarity on public pages to understand page interactions through heatmaps and session recordings. Clarity masks sensitive input content by default. Contact and administrator pages are excluded from Clarity recording. Microsoft processes interaction, device and browser data according to its privacy practices.</p></>}<h2>Fonts and external websites</h2><p>The website fonts are self-hosted, so loading them does not contact an external font service. Visiting a project link opens an external website whose own privacy practices apply.</p><h2>Your information</h2><p>To ask about an inquiry or request its deletion, use Contact Us and include the email address used for your original inquiry. Administrators can remove inquiries from the inbox.</p>
<GuestPrivacy/><ReviewPrivacy/>
</section></>
}
