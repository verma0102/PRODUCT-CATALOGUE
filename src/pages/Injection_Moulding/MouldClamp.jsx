const Mouldclamp = () => {
  return (
    <div id="catalogue6" className="footer_bg">
      <div className="d-flex align-items-center py-2 justify-content-between">
        <span className="bg-dark line_pro_h"></span>
        <h5 className="line_pro_h_hd">
          Injection Moulding Clamping <mark>devices</mark>
        </h5>
      </div>
      <div className="container">
        {/* Product 1 */}
        <div className="product-block">
          <div className="section-title">Mould Clamp</div>
          <div className="row mt-2">
            <div className="col-md-12">
              <p>
                <strong>
                  For Injection Moulding, Die Casting, and Other Clamping
                  Applications
                </strong>
              </p>
              <p>
                Mould Clamp is specifically designed for secure and efficient
                clamping of moulds in injection moulding and die casting
                machines. It provides a strong grip with adjustable height,
                making it suitable for various mould sizes. Manufactured from
                durable hardened steel, it ensures long-lasting performance,
                precise positioning, and repeatable clamping, enhancing
                productivity and safety in industrial machining environments.
              </p>
              <p className="text-muted">
                <em>
                  *Note: Suitable for moulding setups requiring adjustable
                  height and strong clamping; ensures reliable and repeatable
                  clamping performance
                </em>
              </p>
            </div>
          </div>
          <div className="row g-3">
            <div className="col-md-6">
              <img
                src="./src/images/MouldClamp.jpg"
                alt="Tapped End Clamp"
                className="img-fluid"
              />
            </div>
            <div className="col-md-6">
              <img
                src="./src/images/MouldClamp.webp"
                alt="Tapped End Clamp"
                className="img-fluid"
              />
            </div>
          </div>
          <h6 className="mt-2">
            For Plastic Injection Moulding &amp; Pressure Die Casting Machines
          </h6>
          <div className="row mt-2">
            <div className="col-md-12">
              <div className="table-responsive">
                <table className="table table-bordered table-striped table-sm text-center align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Model</th>
                      <th>Suitable for T-Slot Size (T)</th>
                      <th>Total Length (A)</th>
                      <th>Breadth (B)</th>
                      <th>Height</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>VMC-12S</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                    </tr>
                    <tr>
                      <td>VMC-16S</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                    </tr>
                    <tr>
                      <td>VMC-20S</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                    </tr>
                    <tr>
                      <td>VMC-24S</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                      <td>..</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Mouldclamp;
