import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import About from "./pages/about";
import Productcategory from "./pages/mainCotegurges";
import Injectionmoulding from "./pages/InjectionMouldingClampingdevices";
import TappedEndClamp from "./pages/Injection_Moulding/tappedendclamp";
import Forgedmould from "./pages/Injection_Moulding/ForgedMould";
import Mouldclamp from "./pages/Injection_Moulding/MouldClamp";
import PressShopToolClampingdevices from "./pages/ClampingWorkHoldingApplication/PressShopToolClampingdevices/PressShopToolClampingdevices";

export default function Catalogue() {
  const jsons = [
    {
      title: "Introduction",
      bold: false,
      pageNumber: 2,
    },
    {
      title: "Injection Moulding Clamping devices",
      bold: true,
      pageNumber: 3,
      children: [
        //1
        {
          title: "Tapped End Clamp",
          bold: true,
          pageNumber: 4,
          children: [
            { title: "VTEC-12", pageNumber: 5 },
            { title: "VTEC-16", pageNumber: 5 },
            { title: "VTEC-20", pageNumber: 5 },
            { title: "VTEC-24", pageNumber: 5 },
            { title: "VTEC-24 HD", pageNumber: 5 },
            { title: "VTEC-30", pageNumber: 5 },
            { title: "VTEC-Customized Clamp", pageNumber: 5 },
          ],
        },
        //2
        {
          title: "U type Special Mould Clamp",
          bold: true,
          pageNumber: 4,
          children: [
            { title: "VTUC-16S", pageNumber: 5 },
            { title: "VTUC-18S", pageNumber: 5 },
            { title: "VTUC-20S", pageNumber: 5 },
            { title: "VTUC-22S", pageNumber: 5 },
            { title: "VTUC-24S", pageNumber: 5 },
            { title: "VTUC-16T", pageNumber: 5 },
            { title: "VTUC-18T", pageNumber: 5 },
            { title: "VTUC-20T", pageNumber: 5 },
            { title: "VTUC-22T", pageNumber: 5 },
            { title: "VTUC-24T", pageNumber: 5 },
            { title: "VTUC-28T", pageNumber: 5 },
          ],
        },
        //3
        {
          title: "Mould Clamp with Heavy Support Bolt",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VMCH-12-110", pageNumber: 1 },
            { title: "VMCH-16-130", pageNumber: 1 },
            { title: "VMCH-16-160", pageNumber: 1 },
            { title: "VMCH-20-160", pageNumber: 1 },
            { title: "VMCH-20-200", pageNumber: 1 },
            { title: "VMCH-24-225", pageNumber: 1 },
            { title: "VMCH-Customized Clamp", pageNumber: 1 },
          ],
        },
        //4
        {
          title: "Forged Mould Clamp",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VFC-16*135 ( With Mould Stud )", pageNumber: 1 },
            { title: "VFC-16*135 ( With T-Bolt )", pageNumber: 1 },
            { title: "VFC-20*180 ( With Mould Stud )", pageNumber: 1 },
            { title: "VFC-20*180 ( With T-Bolt )", pageNumber: 1 },
            { title: "VFC-24*225 ( With Mould Stud )", pageNumber: 1 },
            { title: "VFC-24*225 ( With T-Bolt )", pageNumber: 1 },
          ],
        },
        //5
        {
          title: "Mould Clamp",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VMC-12S", pageNumber: 1 },
            { title: "VMC-16S", pageNumber: 1 },
            { title: "VMC-20S", pageNumber: 1 },
            { title: "VMC-24S", pageNumber: 1 },
          ],
        },
      ],
    },
    //2
    {
      title: "Press Shop Tool Clamping devices",
      bold: true,
      children: [
        //1
        {
          title: "Strap Clamp",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VSC-8-60", pageNumber: 1 },
            { title: "VSC-10-80", pageNumber: 1 },
            { title: "VSC-12-100", pageNumber: 1 },
            { title: "VSC-12-125", pageNumber: 1 },
            { title: "VSC-14-125", pageNumber: 1 },
            { title: "VSC-16-125", pageNumber: 1 },
            { title: "VSC-16-160", pageNumber: 1 },
            { title: "VSC-20-160", pageNumber: 1 },
            { title: "VSC-20-200", pageNumber: 1 },
            { title: "VSC-24-200", pageNumber: 1 },
            { title: "VSC-24-250", pageNumber: 1 },
            { title: "VSC-24-300", pageNumber: 1 },
            { title: "VSC-24-350", pageNumber: 1 },
            { title: "VSC-30-250", pageNumber: 1 },
            { title: "VSC-Customized Clamp", pageNumber: 1 },
          ],
        },
        //2
        {
          title: "Universal Strap Clamps",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VUSC-12T", pageNumber: 1 },
            { title: "VUSC-14T", pageNumber: 1 },
            { title: "VUSC-16T", pageNumber: 1 },
            { title: "VUSC-18T", pageNumber: 1 },
            { title: "VUSC-20T", pageNumber: 1 },
            { title: "VUSC-22T", pageNumber: 1 },
            { title: "VUSC-24T", pageNumber: 1 },
            { title: "VUSC-28T", pageNumber: 1 },
          ],
        },
        //2
        {
          title: "U Clamp",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VUC-12-160", pageNumber: 1 },
            { title: "VUC-16-200", pageNumber: 1 },
            { title: "VUC-20-250", pageNumber: 1 },
            { title: "VUC-24-250", pageNumber: 1 },
            { title: "VUC-Customized Clamp", pageNumber: 1 },
          ],
        },
      ],
    },
    //3
    {
      title: "Machine Shop Job Clamping devices",
      bold: true,
      children: [
        //1
        {
          title: "Strap Clamp (Same as Above)",
          bold: false,
          pageNumber: 1,
        },
        //2
        {
          title: "Step Strap Clamp (Same as Above)",
          bold: true,
          pageNumber: 1,
          children: [
            { title: "VSSC-12-65", pageNumber: 1 },
            { title: "VSSC-12-100", pageNumber: 1 },
            { title: "VSSC-12-150", pageNumber: 1 },
            { title: "VSSC-16-75", pageNumber: 1 },
            { title: "VSSC-16-125", pageNumber: 1 },
            { title: "VSSC-16-160", pageNumber: 1 },
            { title: "VSSC-20-160", pageNumber: 1 },
            { title: "VSSC-20-200", pageNumber: 1 },
            { title: "VSSC-24-200", pageNumber: 1 },
          ],
        },
      ],
    },
  ];

  const pages = [
    { id: "catalogue", pageNumber: 1 },
    { id: "catalogue1", pageNumber: 2 },
    { id: "catalogue2", pageNumber: 3 },
    { id: "catalogue3", pageNumber: 4 },
    { id: "catalogue4", pageNumber: 5 },
    { id: "catalogue5", pageNumber: 6 },
    { id: "catalogue6", pageNumber: 7 },
    { id: "catalogue7", pageNumber: 8 },
  ];
  const handleExport = async () => {
    const pdf = new jsPDF("p", "mm", "a4", "portrait");
    const pdfWidth = pdf.internal.pageSize.getWidth();

    // helper function
    const addPageFromElement = async (
      pdf,
      elementId,
      pageNumber,
      isFirst = false
    ) => {
      const element = document.getElementById(elementId);
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        enableLinks: true,
      });
      const imgData = canvas.toDataURL("image/png");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      if (!isFirst) pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

      // ✅ Add links based on <a data-page="X">
      const anchorElements = element.querySelectorAll("a[data-page]");
      anchorElements.forEach((anchor) => {
        const targetPage = parseInt(anchor.getAttribute("data-page"));
        const rect = anchor.getBoundingClientRect();

        const { top, left, width, height } = rect;

        // Convert px to mm (jsPDF uses mm)
        const pxToMm = (px) => (px * 25.4) / 96;

        const x = pxToMm(left - element.getBoundingClientRect().left);
        const y = pxToMm(top - element.getBoundingClientRect().top);
        const w = pxToMm(width);
        const h = pxToMm(height);

        // Add PDF internal page link
        pdf.link(x, y, w, h, { pageNumber: targetPage });
      });

      // ✅ Add page number at bottom-right corner
      const pageCount = pageNumber; // 1-based index
      const pageText = `Page ${pageCount}`;
      const fontSize = 12;

      pdf.setFontSize(fontSize);
      pdf.setTextColor(0, 0, 0); // black

      // X and Y positioning
      const marginRight = 10; // 10mm from the right edge
      const x =
        pdf.internal.pageSize.getWidth() -
        pdf.getTextWidth(pageText) -
        marginRight;
      const y = pdf.internal.pageSize.getHeight() - 5; // 10mm from bottom

      pdf.text(pageText, x, y);
    };

    // loop through pages JSON
    for (let i = 0; i < pages.length; i++) {
      const { id, pageNumber } = pages[i];
      await addPageFromElement(pdf, id, pageNumber, i === 0); // first page without addPage()
    }

    // ✅ Outline (bookmarks)
    function addOutlineFromJSON(pdf, items, parent = null) {
      items.forEach((item) => {
        const node = pdf.outline.add(parent, item.title, {
          bold: item.bold || false,
          pageNumber: item.pageNumber || null,
        });

        if (item.children && item.children.length > 0) {
          addOutlineFromJSON(pdf, item.children, node);
        }
      });
    }

    if (pdf.outline) {
      addOutlineFromJSON(pdf, jsons);
    } else {
      console.warn("Outline/Bookmarks not supported in this jsPDF build.");
    }
    pdf.save("with-bookmarks.pdf");
  };

  return (
    <>
      <button onClick={handleExport}>Export as PDF</button>
      <div id="catalogue" className="full_pdf_bg">
        <div className="container cover">
          {/* Logo  */}
          <div className="logo">
            <img src="./src/images/logo.jpeg" alt="Logo" className="w-100" />
          </div>

          {/* Title Section */}
          <div className="mt-5">
            <h1 className="main-title">
              Trusted Engineering <br />
              Partner Redefining Excellence Since 2009
            </h1>
            {/* <h2 className="highlight">Programs</h2> */}
            <p className="sub-text">VE TO Clamping Systems Pvt. Ltd</p>
          </div>

          {/* Circles with Image  */}
          <div className="red-circle">
            <img src="./src/images/leger.webp" alt="team" />
          </div>
          <div className="small-circle"></div>

          {/* Footer */}
          <div className="footer">
            <div>
              <strong>Follow Us</strong>
              <br />
              <a href="tel:+919717724079">
                <i className="fa-solid fa-phone-volume"></i> +91-9717724079
                <br />
                +91-9311138731
              </a>
              <a href="mailto:info.vetoclamps@gmail.com">
                <i className="fa-solid fa-paper-plane"></i>
                info.vetoclamps@gmail.com
                <br />
                bd.vetoclamps@gmail.com
              </a>
              <a href="#">
                <i className="fa-solid fa-location-crosshairs"></i>Plot No. 7,
                Kila No.-5, Gazipur Industrial Area, Sohna Road, Faridabad
                -121004
              </a>
            </div>
          </div>
          <div className="image_main_footer">
            <img src="./src/images/homemain.webp" alt="homemain" />
          </div>
        </div>
      </div>
      <About />
      <Productcategory />
      <Injectionmoulding />
      <TappedEndClamp />
      <Forgedmould />
      <Mouldclamp />
      <PressShopToolClampingdevices />
    </>
  );
}
