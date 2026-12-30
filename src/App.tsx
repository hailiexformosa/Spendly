import { Printer } from 'lucide-react'
import './App.css'

function App() {
  return (
    <main className="design-preview">
      <header className="brand-header">
        <h1>spendly.</h1>
        <span>EST. 2026 / EUR</span>
      </header>

      <section className="brand-introduction">
        <span className="eyebrow">
          001 / A DIFFERENT KIND OF FINANCE
        </span>

        <h2>
          Every penny
          <br />
          <em>tells a story.</em>
        </h2>

        <p>
          A little more mindful. A little less complicated.
          Your spending, on paper.
        </p>
      </section>

      <section
        className="receipt-machine"
        aria-label="Receipt design preview"
      >
        <div className="printer">
          <div className="printer-header">
            <Printer size={20} aria-hidden="true" />
            <span>SPENDLY PRINT SYSTEM</span>
            <span className="printer-status">● READY</span>
          </div>

          <div className="printer-slot" />
        </div>

        <article className="receipt">
          <div className="receipt-heading">
            <h3>SPENDLY.</h3>
            <p>MONTHLY SPENDING RECEIPT</p>
            <p>DESIGN SAMPLE / NO. 00001</p>
          </div>

          <div className="receipt-items">
            <div>
              <span>Groceries</span>
              <span>85.00</span>
            </div>

            <div>
              <span>Clothing</span>
              <span>120.00</span>
            </div>

            <div>
              <span>Coffee & dining</span>
              <span>95.00</span>
            </div>

            <div>
              <span>Transport</span>
              <span>60.00</span>
            </div>

            <div>
              <span>Entertainment</span>
              <span>60.00</span>
            </div>
          </div>

          <div className="receipt-total">
            <span>TOTAL EUR</span>
            <strong>420.00</strong>
          </div>

          <div className="receipt-stamp">
            WITHIN BUDGET
          </div>

          <div className="receipt-barcode" aria-hidden="true" />

          <p className="receipt-footer">
            THANK YOU FOR SPENDING MINDFULLY.
          </p>
        </article>

        <aside className="sticky-note">
          <span>NOTE TO SELF:</span>
          <strong>€180 left!</strong>
          <p>Small choices make a big difference.</p>
        </aside>
      </section>

      <footer className="preview-footer">
        <span>SPENDLY © 2026</span>
        <span>DESIGNED TO MAKE CENTS.</span>
      </footer>
    </main>
  )
}

export default App