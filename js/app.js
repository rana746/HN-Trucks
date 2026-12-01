// HN Trucks - AngularJS app
var app = angular.module('hnApp', []);

// ===== Contact info: edit here, the whole site updates =====
var site = {
  // WhatsApp numbers: country code, no + and no spaces. An empty one is hidden.
  whatsapp: ['966561419867', '966595203367'],
  email: 'Hshamnasr41@gmail.com'
};

// ===== General texts =====
var text = {
  ar: {
    home: 'الرئيسية', services: 'خدماتنا', contact: 'تواصل معنا',
    heroTitle: 'HN Trucks',
    heroText: 'صيانة وبرمجة وفحص كمبيوتر للشاحنات',
    brandsTitle: 'البراندات التي نعمل بها',
    contactText: 'يسعدنا تواصلك معنا في أي وقت',
    whatsapp: 'واتساب', email: 'البريد الإلكتروني',
    privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام',
    rights: '© 2026 HN-Trucks. جميع الحقوق محفوظة.'
  },
  en: {
    home: 'Home', services: 'Services', contact: 'Contact Us',
    heroTitle: 'HN Trucks',
    heroText: 'Maintenance, programming and computer diagnostics for trucks',
    brandsTitle: 'Brands We Work With',
    contactText: 'We are happy to hear from you at any time',
    whatsapp: 'WhatsApp', email: 'Email',
    privacy: 'Privacy Policy', terms: 'Terms and Conditions',
    rights: '© 2026 HN-Trucks. All rights reserved.'
  }
};

// ===== Brands =====
var brands = [
  { ar: 'مرسيدس', en: 'Mercedes', logo: 'images/brands/mercedes.svg' },
  { ar: 'فولفو', en: 'Volvo', logo: 'images/brands/volvo.svg' },
  { ar: 'إيفيكو', en: 'Iveco', logo: 'images/brands/iveco.svg' },
  { ar: 'مان', en: 'Man', logo: 'images/brands/man.svg' },
  { ar: 'سكانيا', en: 'Scania', logo: 'images/brands/scania.svg' },
  { ar: 'شاحنات صينية', en: 'Chinese Trucks' }      // no logo = shows a truck icon
];

// ===== Services (icon = Font Awesome class) =====
var services = [
  { icon: 'fa-wrench',
    title: { ar: 'صيانة الشاحنات', en: 'Truck Maintenance' },
    desc: { ar: 'صيانة دورية وإصلاح شامل لجميع أجزاء الشاحنة.', en: 'Regular service and full repair for every part of your truck.' } },
  { icon: 'fa-laptop-code',
    title: { ar: 'فحص كمبيوتر', en: 'Computer Diagnostics' },
    desc: { ar: 'فحص كمبيوتر دقيق لتحديد الأعطال وقراءة الأكواد.', en: 'Accurate computer scan to find faults and read error codes.' } },
  { icon: 'fa-microchip',
    title: { ar: 'إصلاح وبرمجة كنترولات', en: 'Controller Repair and Programming' },
    desc: { ar: 'إصلاح وبرمجة وحدات التحكم لجميع الموديلات.', en: 'Repair and programming of control units for all models.' } },
  { icon: 'fa-file-code',
    title: { ar: 'إلغاء أنظمة البيئة', en: 'Environmental Systems Removal' },
    desc: { ar: 'إلغاء أنظمة البيئة بالتعديل على الملفات الأصلية.', en: 'Environmental systems removal by editing the original files.' } },
  { icon: 'fa-gears',
    title: { ar: 'قطع غيار مستعملة للبيع', en: 'Used Spare Parts for Sale' },
    desc: { ar: 'قطع غيار مستعملة بحالة جيدة لمختلف الشاحنات.', en: 'Good-condition used spare parts for different trucks.' } }
];

// ===== Main controller (language, direction, data) =====
app.controller('MainCtrl', function ($scope) {
  $scope.site = site;
  $scope.brands = brands;
  $scope.services = services;
  $scope.numbers = site.whatsapp.filter(Boolean);   // only the filled WhatsApp numbers

  // Opens Gmail with a new message to our email
  $scope.gmailLink = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + site.email;

  // Shows 966561419867 as +966 56 141 9867
  $scope.format = function (n) {
    return '+' + n.replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4');
  };

  $scope.setLang = function (lang) {
    $scope.lang = lang;
    $scope.t = text[lang];
    $scope.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    $scope.bootstrapCss = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap' +
      (lang === 'ar' ? '.rtl' : '') + '.min.css';
    localStorage.setItem('lang', lang);      // remember the choice on all pages
  };

  $scope.setLang(localStorage.getItem('lang') || 'ar');   // Arabic is the default
});

// ===== Navbar: <site-navbar page="home"> =====
app.directive('siteNavbar', function () {
  return {
    restrict: 'E',
    scope: true,
    link: function (scope, el, attrs) { scope.page = attrs.page; },
    template: `
      <nav class="navbar navbar-expand-md navbar-dark bg-black sticky-top">
        <div class="container">
          <a class="navbar-brand" href="index.html"><img src="images/logo.png" alt="HN Trucks"></a>
          <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="menu">
            <ul class="navbar-nav mx-auto">
              <li class="nav-item"><a class="nav-link" ng-class="{active: page=='home'}" href="index.html">{{t.home}}</a></li>
              <li class="nav-item"><a class="nav-link" ng-class="{active: page=='services'}" href="services.html">{{t.services}}</a></li>
              <li class="nav-item"><a class="nav-link" ng-class="{active: page=='contact'}" href="contact.html">{{t.contact}}</a></li>
            </ul>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-light" ng-class="{active: lang=='ar'}" ng-click="setLang('ar')">
                <img src="https://flagcdn.com/w20/eg.png" alt="EG"> العربية
              </button>
              <button class="btn btn-sm btn-outline-light" ng-class="{active: lang=='en'}" ng-click="setLang('en')">
                <img src="https://flagcdn.com/w20/us.png" alt="US"> English
              </button>
            </div>
          </div>
        </div>
      </nav>`
  };
});

// ===== Footer: <site-footer> =====
app.directive('siteFooter', function () {
  return {
    restrict: 'E',
    scope: true,
    template: `
      <footer>
        <div class="container">
          <div class="footer-row d-flex justify-content-between align-items-center flex-wrap gap-3">
            <img src="images/logo.png" alt="HN Trucks">
            <div class="text-center">
              <a href="#" class="d-block">{{t.privacy}}</a>
              <a href="#" class="d-block">{{t.terms}}</a>
            </div>
            <div class="social">
              <!-- one number: opens the chat directly -->
              <a ng-if="numbers.length == 1" ng-href="https://wa.me/{{numbers[0]}}" target="_blank"><i class="fa-brands fa-whatsapp"></i></a>
              <!-- more than one number: small menu to choose -->
              <span class="dropup" ng-if="numbers.length > 1">
                <a href="#" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa-brands fa-whatsapp"></i></a>
                <ul class="dropdown-menu">
                  <li ng-repeat="n in numbers"><a class="dropdown-item" dir="ltr" ng-href="https://wa.me/{{n}}" target="_blank">{{format(n)}}</a></li>
                </ul>
              </span>
              <a ng-href="{{gmailLink}}" target="_blank"><i class="fa-solid fa-envelope"></i></a>
            </div>
          </div>
          <p class="text-center small text-secondary mt-4 mb-0">{{t.rights}}</p>
        </div>
      </footer>`
  };
});

// ===== Smooth appear on scroll: add the attribute "reveal" to any element =====
app.directive('reveal', function () {
  return {
    link: function (scope, el) {
      el.addClass('reveal');
      var observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          el.addClass('show');
          observer.disconnect();
        }
      }, { threshold: 0.15 });
      observer.observe(el[0]);
    }
  };
});
