export default function ShippingForm ({}){
    return <div className="shipping-form">
            <h2>Shipping Address</h2>
            <form>
              <div className="form-group">
                <label htmlFor="street">Street:</label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value=""

                  placeholder=""
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">City:</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value=""
                  placeholder=""
                />
              </div>

              <div className="form-group">
                <label htmlFor="zipCode">Zip Code:</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                value=""
                  placeholder=""
                />
              </div>
            </form>
          </div>
}