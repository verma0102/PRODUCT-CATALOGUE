const About = () => {
    return (
        <div id="catalogue1" className="full_pdf_about">
            <div className="about-banner p-4">
                <div className="container">
                    <div className="row align-items-center">
                        <img src="./src/images/logo.png" alt="log" className="col-3 p-1 bg-white rounded d-block" />
                        <h2 className="text-white col-9 text-center fs-1 fw-bold">INTRODUCTION</h2>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="row row-cols-1 row-cols-md-2 g-4 mt-2">
                    <div className="col">
                        <div className="card bg-transparent" style={{ height: "320px" }}>
                            <div className="card-body">
                                <h5 className="card-title pb-2 about-banner_content"> Overview</h5>
                                <p className="card-text">VETO Clamping Systems Pvt. Ltd. is a trusted manufacturer of clamping elements, tool room accessories, and customized solutions. With a focus on innovation, precision, and customer satisfaction, we serve industries like plastic moulding, die casting, and sheet metal. Our quality-driven approach ensures durable, efficient, and cost-effective products worldwide.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card bg-transparent" style={{ height: "320px" }}>
                            <div className="card-body">
                                <h5 className="card-title pb-2 about-banner_content"> Challenges</h5>
                                <p className="card-text">Manufacturing industries face challenges like precision errors, downtime, poor-quality parts, and lack of customization. At VETO Clamping Systems Pvt. Ltd., we address these with advanced CNC/VMC technology, durable components, and innovative solutions. Our expertise ensures reduced downtime, enhanced accuracy, and reliable performance, empowering industries to stay competitive globally.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mx-2 mt-4 w-75">
                    <h5 className="pb-2 about-banner_content">Solution</h5>
                    <p>Our smart optimisation approach ensures maximum efficiency and measurable results through 3 streamlined steps.</p>
                </div>
                <div className="row row-cols-1 row-cols-md-3 g-3">
                    <div className="col">
                        <div className="card bg-transparent solution_box" style={{ height: "350px" }}>
                            <i className="fa-solid fa-1"></i>
                            <div className="card-body">
                                <h5 className="card-title">Data Collection & Analysis</h5>
                                <p className="card-text">We gather historical and real-time operational data from the system. This information is processed through our analytics engine to identify inefficiencies and opportunities for optimisation.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card bg-transparent solution_box" style={{ height: "350px" }}>
                            <i className="fa-solid fa-2"></i>
                            <div className="card-body">
                                <h5 className="card-title">Strategy Design & Implementation</h5>
                                <p className="card-text">Based on insights, an optimised control strategy is designed and shared in a simplified format for seamless integration into existing systems with minimal disruption.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card bg-transparent solution_box" style={{ height: "350px" }}>
                            <i className="fa-solid fa-3"></i>
                            <div className="card-body">
                                <h5 className="card-title">Performance Measurement</h5>
                                <p className="card-text">Post-implementation, we measure and verify actual savings against the baseline. Continuous monitoring and re-optimisation ensure sustainable improvements and long-term efficiency.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default About;