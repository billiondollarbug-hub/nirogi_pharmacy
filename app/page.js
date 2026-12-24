import Header from '../components/Header';
import Footer from '../components/Footer';
import Showcase from '../components/Showcase';
import MoreFeatures from '../components/MoreFeatures';
import Person from '../components/Person';
import Contact from '../components/contact';

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
<section className="hero">
<div className="container hero-grid">
<Person name="mother" />
<div>
<div className="eyebrow">Pharmacy management system for Nepal</div>
<h1>Run your pharmacy with <em>more confidence.</em>
</h1>
<p className="hero-copy">Nirogi is a pharmacy management system that brings medicine inventory, billing, purchases and everyday pharmacy operations together in one connected workspace.</p>
<div className="hero-actions">
<a className="btn" href="#demo">Book a personal demo <span>→</span>
</a>
<a className="btn btn-outline" href="#features">Explore the platform</a>
</div>
<div className="hero-note">A pharmacy-focused platform for teams in Nepal.</div>
</div>
<div className="visual">
<div className="dashboard">
<div className="dash-top">
<span>● &nbsp; ● &nbsp; ●</span>
<span className="dash-brand"><b>NIROGI</b> &nbsp; / &nbsp; DASHBOARD</span>
<span>Overview</span>
</div>
<div className="dash-body">
<div className="dash-title">Your pharmacy at a glance <span className="dash-tag">Dashboard preview</span>
</div>
<div className="stats">
<div className="stat">
<small>Net sales</small>
<strong>Rs. —</strong>
<span className="up">Sales overview</span>
</div>
<div className="stat">
<small>Invoices</small>
<strong>—</strong>
<span className="up">Billing activity</span>
</div>
<div className="stat">
<small>Stock alerts</small>
<strong>—</strong>
<span className="up">Items to review</span>
</div>
</div>
<div className="graph">
<i style={{height: '35%'}}>
</i>
<i style={{height: '55%'}}>
</i>
<i style={{height: '43%'}}>
</i>
<i style={{height: '78%'}}>
</i>
<i style={{height: '61%'}}>
</i>
<i style={{height: '89%'}}>
</i>
<i style={{height: '72%'}}>
</i>
</div>
<div className="dash-lower">
<div className="dash-box">
<b>Inventory attention</b>
<div className="fake-line green">
</div>
<div className="fake-line">
</div>
<div className="fake-line" style={{width: '55%'}}>
</div>
</div>
<div className="dash-box">
<b>Recent activity</b>
<div className="fake-line">
</div>
<div className="fake-line green">
</div>
<div className="fake-line" style={{width: '65%'}}>
</div>
</div>
</div>
</div>
</div>
<div className="float-card">
<strong>One connected workspace</strong>Stock · Sales · Reports</div>
</div>
</div>
</section>
<section className="section">
<div className="container">
<div className="section-head">
<div className="eyebrow">The everyday reality</div>
<h2>Less time chasing information. More clarity across your pharmacy.</h2>
<p>Pharmacy operations involve many details. Nirogi brings key tasks into a more organized daily workflow.</p>
</div>
<div className="cards">
<article className="card">
<div className="card-icon">⌕</div>
<h3>Know what is in stock</h3>
<p>Keep medicine quantities, batches and expiry information organized and easier to review.</p>
</article>
<article className="card">
<div className="card-icon">▤</div>
<h3>Keep counter work moving</h3>
<p>Bring sales, invoices, payment records and customer credit into a consistent billing workflow.</p>
</article>
<article className="card">
<div className="card-icon">◷</div>
<h3>See the bigger picture</h3>
<p>Review sales, expenses, inventory and dues through the platform's reporting areas.</p>
</article>
</div>
</div>
</section>
<section className="section section-soft" id="features">
<div className="container">
<div className="section-head">
<div className="eyebrow">Explore Nirogi</div>
<h2>The tools behind a well-managed pharmacy.</h2>
<p>From the medicine shelf to the business overview, keep the important parts of your operation connected.</p>
</div>
<Showcase />
<MoreFeatures />
</div>
</section>
<section className="section" id="workflow">
<div className="container split">
<div>
<div className="eyebrow">A day with Nirogi</div>
<h2>One connected flow, from receiving stock to reviewing the day.</h2>
<p className="muted">See how the platform's core areas fit into the rhythm of a pharmacy.</p>
<div className="steps">
<div className="step">
<div className="stepno">1</div>
<div>
<b>Receive and record stock</b>
<span>Enter purchases, batches, quantities and expiry dates.</span>
</div>
</div>
<div className="step">
<div className="stepno">2</div>
<div>
<b>Serve customers</b>
<span>Use the billing workflow and record payment or credit.</span>
</div>
</div>
<div className="step">
<div className="stepno">3</div>
<div>
<b>Review inventory</b>
<span>Act on low-stock and expiry alerts.</span>
</div>
</div>
<div className="step">
<div className="stepno">4</div>
<div>
<b>Understand performance</b>
<span>Review reports covering sales, expenses and dues.</span>
</div>
</div>
</div>
</div>
<div className="journey-visual">
<div>
<div className="eyebrow">Your pharmacy, connected</div>
<h3>Make the daily workflow easier to follow.</h3>
<p>Bring the operational picture together instead of relying on scattered records and disconnected processes.</p>
</div>
<div>
<div className="journey-item">01 &nbsp; Stock and batches</div>
<div className="journey-item">02 &nbsp; Billing and invoices</div>
<div className="journey-item">03 &nbsp; Reports and review</div>
</div>
</div>
</div>
</section>
<section className="section section-soft" id="why-nirogi">
<div className="container local-grid">
<div>
<div className="eyebrow">Built with local workflows in mind</div>
<h2>Pharmacy management with Nepal in view.</h2>
<p className="muted">Nirogi includes local operating context such as Nepali calendar dates and Nepalese rupee values, alongside pharmacy administration features.</p>
<p className="muted">Explore the workflows with our team and see how they fit your pharmacy's day-to-day needs.</p>
</div>
<div className="local-panel">
<h3>Explore in your personal demo</h3>
<ul>
<li>Medicine batches, stock and expiry alerts</li>
<li>Customer credit accounts</li>
<li>Supplier purchases and expense records</li>
<li>Reports, staff attendance and permissions</li>
</ul>
<div className="trust-note">Specific tax, payment-gateway and regulatory integrations should be confirmed with the Nirogi team before relying on them.</div>
</div>
</div>
</section>
<section className="section section-soft" id="pricing">
<div className="container">
<Person name="girl" />
<div className="section-head">
<div className="eyebrow">Plans & onboarding</div>
<h2>Find the right setup for your pharmacy.</h2>
<p>Talk with the Nirogi team about your pharmacy's size, staff and workflow needs.</p>
</div>
<div className="pricing-card">
<div>
<h3>Explore Nirogi</h3>
<p>Get a guided walkthrough and discuss the right plan for your pharmacy.</p>
</div>
<a className="btn" href="#demo">Discuss your needs →</a>
</div>
</div>
</section>
<section className="section" id="demo">
<div className="container">
<div className="cta">
<div className="eyebrow">Take the next step</div>
<h2>See what a clearer pharmacy workflow looks like.</h2>
<p>Tell us a little about your pharmacy. The Nirogi team can help you explore the pharmacy management system and arrange a personal demo.</p>
<div className="contact-wrap">
<div className="contact-intro">
<h3>Let's talk about your pharmacy.</h3>
<p>Whether you want a product demo or have a question, send us a message. Share your details and we can follow up.</p>
<div className="contact-points">
<div>✓ Explore inventory and expiry tracking</div>
<div>✓ See billing, purchases and reports</div>
<div>✓ Discuss your pharmacy's workflow</div>
</div>
</div>
<Contact />
</div>
</div>
</div>
</section>
      </main>
      <Footer />
    </>
  );
}
