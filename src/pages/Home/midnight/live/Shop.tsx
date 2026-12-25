/** The made-up shop's checkout page, a website of its own. Each step fills in one more part of it. */
export function Shop({ step }: { step: number }) {
  const fields = [["Name", "Jo Rivera"], ["Address", "12 Pier Street"], ["Delivery", "Arrives in 2 days"]];
  return (
    <div className="shop">
      <header><b>harbor</b><span>Mugs</span><span>Lamps</span><span>Blankets</span></header>
      <div className="shop-body">
        <div>
          <h4>Checkout</h4>
          {fields.map(([label, value], index) => <label key={label} data-active={step === index}>{label}<span>{step >= index ? value : ""}</span></label>)}
          <em data-done={step > 3}>{step > 3 ? "Order placed" : "Place order"}</em>
        </div>
        <aside><i /><p>Tide mug<b>$24</b></p><p>Shipping<b>Free</b></p></aside>
      </div>
    </div>
  );
}
