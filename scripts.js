
const svgObject = document.getElementById('svg_object');
// Đợi cho file SVG được tải xong
svgObject.addEventListener('load', function () {
    // Lấy tài liệu SVG bên trong object
    const svgDoc = svgObject.contentDocument;
    //chèn css
    const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    styleLink.setAttribute("rel", "stylesheet");
    styleLink.setAttribute("type", "text/css");
    styleLink.setAttribute("href", "./style.css");
    const rootSVG = svgDoc.documentElement;
    rootSVG.insertBefore(styleLink, rootSVG.firstChild);


    // code js cho svg
    const Dashboard = svgDoc.getElementById('DB_btn');
    if (Dashboard) {
        Dashboard.addEventListener('click', function () {
            console.log('Dashboard clicked!');
        });
    }
    const CongViec = svgDoc.getElementById('CV_btn');
    if (CongViec) {
        CongViec.addEventListener('click', function () {
            console.log('CongViec clicked!');
        });
    }
    const HSNS = svgDoc.getElementById('HSNS_btn');
    if (HSNS) {
        HSNS.addEventListener('click', function () {
            console.log('HSNS clicked!');
        });
    }

    const QuyTrinh = svgDoc.getElementById('QT_btn');
    if (QuyTrinh) {
        QuyTrinh.addEventListener('click', function () {
            console.log('QuyTrinh clicked!');
        });
    }




});




