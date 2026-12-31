import {
  CreditCardIcon,
  DatabaseIcon,
  GraduationCapIcon,
  ImageIcon,
  MailIcon,
  MessageIcon,
  ServerIcon,
  ShoppingCartIcon,
  TruckIcon,
} from './icons';

export default function SystemArchitecture() {
  return (
    <div className="arch-diagram" role="region" aria-label="Charan Organics connected platform overview">
      <div className="arch-tier">
        <p className="arch-tier-label">01 / Customer &amp; Student Experience</p>
        <div className="arch-grid-2">
          <div className="arch-node arch-node--sapphire">
            <span className="arch-node-icon"><ShoppingCartIcon /></span>
            <div>
              <strong>Online Storefront</strong>
              <span>charanorganics.com — Fast mobile shopping for 300+ products</span>
            </div>
          </div>
          <div className="arch-node arch-node--teal">
            <span className="arch-node-icon"><GraduationCapIcon /></span>
            <div>
              <strong>Learning Academy</strong>
              <span>learn.charanorganics.com — Protected course access for enrolled students</span>
            </div>
          </div>
        </div>
      </div>

      <div className="arch-connector" aria-hidden="true">
        <span></span>
      </div>

      <div className="arch-tier">
        <p className="arch-tier-label">02 / Order, Payment &amp; Access Engine</p>
        <div className="arch-node arch-node--navy">
          <span className="arch-node-icon"><ServerIcon /></span>
          <div>
            <strong>Central Business Operations &amp; Security</strong>
            <span>Verified order processing, payment confirmation, course unlocks, delivery syncing, and staff admin tools</span>
          </div>
        </div>
      </div>

      <div className="arch-connector" aria-hidden="true">
        <span></span>
      </div>

      <div className="arch-tier">
        <p className="arch-tier-label">03 / Business Systems &amp; Customer Reach</p>
        <div className="arch-grid-3">
          <div className="arch-node">
            <span className="arch-node-icon"><DatabaseIcon /></span>
            <div>
              <strong>Secure Accounts &amp; Data</strong>
              <span>Protected customer, order, and student records</span>
            </div>
          </div>
          <div className="arch-node">
            <span className="arch-node-icon"><ImageIcon /></span>
            <div>
              <strong>Fast Image Optimization</strong>
              <span>Quick-loading visuals so shoppers reach you faster</span>
            </div>
          </div>
          <div className="arch-node">
            <span className="arch-node-icon"><MailIcon /></span>
            <div>
              <strong>Automated Customer Emails</strong>
              <span>Instant order receipts and account updates</span>
            </div>
          </div>
          <div className="arch-node">
            <span className="arch-node-icon"><CreditCardIcon /></span>
            <div>
              <strong>Instant Online Payments</strong>
              <span>Smooth UPI &amp; card checkout confirmation</span>
            </div>
          </div>
          <div className="arch-node">
            <span className="arch-node-icon"><TruckIcon /></span>
            <div>
              <strong>Shipping &amp; Live Tracking</strong>
              <span>Automated labels and delivery status updates</span>
            </div>
          </div>
          <div className="arch-node">
            <span className="arch-node-icon"><MessageIcon /></span>
            <div>
              <strong>WhatsApp Order Alerts</strong>
              <span>Direct order updates sent straight to buyers</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
