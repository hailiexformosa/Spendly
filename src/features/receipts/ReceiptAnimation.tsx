import type { ReactNode } from 'react'
import './ReceiptAnimation.css'

interface ReceiptAnimationProps {
  children: ReactNode
  printVersion: number
}

function ReceiptAnimation({
  children,
  printVersion,
}: ReceiptAnimationProps) {
  return (
    <div className="receipt-animation-container">
      <div
        key={printVersion}
        className={
          printVersion > 0
            ? 'receipt-printing'
            : 'receipt-stationary'
        }
      >
        {children}
      </div>
    </div>
  )
}

export default ReceiptAnimation