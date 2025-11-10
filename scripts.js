
document.addEventListener('DOMContentLoaded', function () {




    // /**ver1 */
    // /**      menu phân hệ      */
    // const svgMenu = document.getElementById("menu_phanhe");
    // const svgMenuBase = document.getElementById("menu_phanhe_base")
    // const svgMenuHeader = document.getElementById("svg_phanhe_header")

    // function click_Menu() {
    //     console.log('menu clicked!');
    //     svgMenuBase.style.opacity = '1';
    //     svgMenu.style.opacity = '1';
    //     svgMenu.style.pointerEvents = 'auto';
    //     console.log('done!');
    // }
    // function close_Menu() {
    //     console.log('close menu clicked!');
    //     svgMenuBase.style.opacity = '0';
    //     svgMenu.style.opacity = '0';
    //     svgMenu.style.pointerEvents = 'none';
    //     console.log('done!');
    // }
    // svgMenuHeader.addEventListener('load', function () {
    //     const svgDoc = svgMenuHeader.contentDocument;
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstChild)

    //     const close = svgDoc.getElementById('close_menu_btn')
    //     if (close) {
    //         close.addEventListener('click', function () {
    //             close_Menu()
    //         })
    //     }

    // });
    // /**end */



    // /**     đổi trang        */
    // const svgObjectHSNS = document.getElementById('svg_object_HSNS');
    // const svgObjectDashboard = document.getElementById('svg_object_dashboard');
    // const svgObjectCongViec = document.getElementById('svg_object_congviec');
    // const svgObjectQuyTrinh = document.getElementById('svg_object_quytrinh');

    // function click_HSNS() {
    //     console.log('HSNS clicked!');
    //     svgObjectHSNS.style.opacity = '1';
    //     svgObjectHSNS.style.pointerEvents = 'auto';
    //     svgObjectDashboard.style.opacity = '0';
    //     svgObjectDashboard.style.pointerEvents = 'none';
    //     svgObjectCongViec.style.opacity = '0';
    //     svgObjectCongViec.style.pointerEvents = 'none';
    //     svgObjectQuyTrinh.style.opacity = '0';
    //     svgObjectQuyTrinh.style.pointerEvents = 'none';
    //     console.log('done!');
    // }
    // function click_Dashboard() {
    //     console.log('Dashboard clicked!');
    //     svgObjectHSNS.style.opacity = '0';
    //     svgObjectHSNS.style.pointerEvents = 'none';
    //     svgObjectDashboard.style.opacity = '1';
    //     svgObjectDashboard.style.pointerEvents = 'auto';
    //     svgObjectCongViec.style.opacity = '0';
    //     svgObjectCongViec.style.pointerEvents = 'none';
    //     svgObjectQuyTrinh.style.opacity = '0';
    //     svgObjectQuyTrinh.style.pointerEvents = 'none';
    //     console.log('done!');
    // }
    // function click_CongViec() {
    //     console.log('CongViec clicked!');
    //     svgObjectHSNS.style.opacity = '0';
    //     svgObjectHSNS.style.pointerEvents = 'none';
    //     svgObjectDashboard.style.opacity = '0';
    //     svgObjectDashboard.style.pointerEvents = 'none';
    //     svgObjectCongViec.style.opacity = '1';
    //     svgObjectCongViec.style.pointerEvents = 'auto';
    //     svgObjectQuyTrinh.style.opacity = '0';
    //     svgObjectQuyTrinh.style.pointerEvents = 'none';
    //     console.log('done!');
    // }
    // function click_QuyTrinh() {
    //     console.log('QuyTrinh clicked!');
    //     svgObjectHSNS.style.opacity = '0';
    //     svgObjectHSNS.style.pointerEvents = 'none';
    //     svgObjectDashboard.style.opacity = '0';
    //     svgObjectDashboard.style.pointerEvents = 'none';
    //     svgObjectCongViec.style.opacity = '0';
    //     svgObjectCongViec.style.pointerEvents = 'none';
    //     svgObjectQuyTrinh.style.opacity = '1';
    //     svgObjectQuyTrinh.style.pointerEvents = 'auto';
    //     console.log('done!');
    // }

    // svgObjectHSNS.addEventListener('load', function () {
    //     //chèn css
    //     const svgDoc = svgObjectHSNS.contentDocument;
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstChild);

    //     // code js cho svg
    //     const Dashboard = svgDoc.getElementById('DB_btn');
    //     if (Dashboard) {
    //         Dashboard.addEventListener('click', function () {
    //             click_Dashboard();
    //         });
    //     }
    //     const CongViec = svgDoc.getElementById('CV_btn');
    //     if (CongViec) {
    //         CongViec.addEventListener('click', function () {
    //             click_CongViec()
    //         });
    //     }
    //     const HSNS = svgDoc.getElementById('HSNS_btn');
    //     if (HSNS) {
    //         HSNS.addEventListener('click', function () {
    //             click_HSNS();
    //         });
    //     }
    //     const QuyTrinh = svgDoc.getElementById('QT_btn');
    //     if (QuyTrinh) {
    //         QuyTrinh.addEventListener('click', function () {
    //             click_QuyTrinh()
    //         });
    //     }
    //     const Menu = svgDoc.getElementById('Menu_btn');
    //     if (Menu) {
    //         Menu.addEventListener('click', function () {
    //             click_Menu();
    //         })
    //     }
    // });


    // svgObjectDashboard.addEventListener('load', function () {
    //     //chèn css
    //     const svgDoc = svgObjectDashboard.contentDocument;
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstChild);

    //     // code js cho svg
    //     const Dashboard = svgDoc.getElementById('DB_btn');
    //     if (Dashboard) {
    //         Dashboard.addEventListener('click', function () {
    //             click_Dashboard();
    //         });
    //     }
    //     const CongViec = svgDoc.getElementById('CV_btn');
    //     if (CongViec) {
    //         CongViec.addEventListener('click', function () {
    //             click_CongViec()
    //         });
    //     }
    //     const HSNS = svgDoc.getElementById('HSNS_btn');
    //     if (HSNS) {
    //         HSNS.addEventListener('click', function () {
    //             click_HSNS();
    //         });
    //     }
    //     const QuyTrinh = svgDoc.getElementById('QT_btn');
    //     if (QuyTrinh) {
    //         QuyTrinh.addEventListener('click', function () {
    //             click_QuyTrinh()
    //         });
    //     }
    //     //menu
    //     const Menu = svgDoc.getElementById('Menu_btn');
    //     if (Menu) {
    //         Menu.addEventListener('click', function () {
    //             click_Menu()
    //         })
    //     }
    // });

    // svgObjectCongViec.addEventListener('load', function () {
    //     //chèn css
    //     const svgDoc = svgObjectCongViec.contentDocument;
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstChild);

    //     // code js cho svg
    //     const Dashboard = svgDoc.getElementById('DB_btn');
    //     if (Dashboard) {
    //         Dashboard.addEventListener('click', function () {
    //             click_Dashboard();
    //         });
    //     }
    //     const CongViec = svgDoc.getElementById('CV_btn');
    //     if (CongViec) {
    //         CongViec.addEventListener('click', function () {
    //             click_CongViec()
    //         });
    //     }
    //     const HSNS = svgDoc.getElementById('HSNS_btn');
    //     if (HSNS) {
    //         HSNS.addEventListener('click', function () {
    //             click_HSNS();
    //         });
    //     }
    //     const QuyTrinh = svgDoc.getElementById('QT_btn');
    //     if (QuyTrinh) {
    //         QuyTrinh.addEventListener('click', function () {
    //             click_QuyTrinh()
    //         });
    //     }
    //     const Menu = svgDoc.getElementById('Menu_btn');
    //     if (Menu) {
    //         Menu.addEventListener('click', function () {
    //             click_Menu()
    //         })
    //     }
    // });

    // svgObjectQuyTrinh.addEventListener('load', function () {
    //     //chèn css
    //     const svgDoc = svgObjectQuyTrinh.contentDocument;
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstChild);

    //     // code js cho svg
    //     const Dashboard = svgDoc.getElementById('DB_btn');
    //     if (Dashboard) {
    //         Dashboard.addEventListener('click', function () {
    //             click_Dashboard();
    //         });
    //     }
    //     const CongViec = svgDoc.getElementById('CV_btn');
    //     if (CongViec) {
    //         CongViec.addEventListener('click', function () {
    //             click_CongViec()
    //         });
    //     }
    //     const HSNS = svgDoc.getElementById('HSNS_btn');
    //     if (HSNS) {
    //         HSNS.addEventListener('click', function () {
    //             click_HSNS();
    //         });
    //     }
    //     const QuyTrinh = svgDoc.getElementById('QT_btn');
    //     if (QuyTrinh) {
    //         QuyTrinh.addEventListener('click', function () {
    //             click_QuyTrinh()
    //         });
    //     }
    //     const Menu = svgDoc.getElementById('Menu_btn');
    //     if (Menu) {
    //         Menu.addEventListener('click', function () {
    //             click_Menu()
    //         })
    //     }
    // });



    // /** chatbot */
    // const svgChatbot = document.getElementById('demo_chatbot')
    // const svgChatbotChatbox = document.getElementById('demo_chatbot_chatbox')
    // const svgChatboxHead = document.getElementById('demo_chatbot_chathead')
    // function openChat(e) {
    //     e.style.transform = 'translate(0%, 0%)';
    //     e.style.opacity = '1'
    //     e.style.pointerEvents = 'auto'
    //     e.style.transition = ' all 0.5s ease';
    // }
    // function closeChat(e) {
    //     e.style.opacity = '0'
    //     e.style.pointerEvents = 'none'
    //     e.style.transition = ' all 0.5s ease';
    //     e.style.transform = 'translate(0%, 0%)';
    // }
    // function transformChat(e) {
    //     setTimeout(() => {
    //         e.style.transform = 'translate(10%, -20%)';
    //         e.style.transition = ' all 0s ease';
    //     }, 1000);
    // }


    // svgChatbot.addEventListener('load', function () {
    //     const svgDoc = svgChatbot.contentDocument
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstSChild);

    //     svgChatbot.style.opacity = '1';
    //     svgChatbot.style.pointerEvents = 'auto';

    //     const btn = svgDoc.getElementById('demo_chatbot_btn');
    //     if (btn) {
    //         btn.style.opacity = '1';
    //         btn.style.pointerEvents = 'auto';
    //         console.log('load chatbot menu button');

    //         const menu = svgDoc.getElementById('demo_chatbot_menu')
    //         let check = false
    //         if (menu) {
    //             btn.addEventListener('click', function () {
    //                 if (check) {
    //                     menu.style.pointerEvents = 'none'
    //                     menu.style.opacity = '0'
    //                     menu.style.transition = ' opacity 0.5s ease';
    //                     check = false
    //                 } else {
    //                     menu.style.pointerEvents = 'auto'
    //                     menu.style.opacity = '1'
    //                     menu.style.transition = ' opacity 0.5s ease';
    //                     check = true

    //                     const open = svgDoc.getElementById('demo_chatbot_open')
    //                     if (open) {
    //                         open.addEventListener('click', function () {
    //                             console.log('open click')
    //                             menu.style.pointerEvents = 'none'
    //                             menu.style.opacity = '0'
    //                             menu.style.transition = ' opacity 0.5s ease';
    //                             check = false
    //                             openChat(svgChatbotChatbox)
    //                         })


    //                     }
    //                 }
    //             })
    //         }
    //     }
    // })

    // svgChatboxHead.addEventListener('load', function () {
    //     const svgDoc = svgChatboxHead.contentDocument
    //     const styleLink = svgDoc.createElementNS("http://www.w3.org/1999/xhtml", "link");
    //     styleLink.setAttribute("rel", "stylesheet");
    //     styleLink.setAttribute("type", "text/css");
    //     styleLink.setAttribute("href", "../style.css");
    //     const rootSVG = svgDoc.documentElement;
    //     rootSVG.insertBefore(styleLink, rootSVG.firstSChild);

    //     const close = svgDoc.getElementById('demo_chatbot_close')
    //     if (close) {
    //         console.log('close check')

    //         close.addEventListener('click', function () {
    //             console.log('close click')

    //             closeChat(svgChatbotChatbox)

    //             transformChat(svgChatbotChatbox)

    //         })
    //     }

    // })




    // /**end */

});


