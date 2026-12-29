
import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { HttpserviceService } from '../httpservice.service';
import { ServiceLocatorService } from '../service-locator.service';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  endpoint = "http://localhost:8080/Auth/";

  form: any = {
    data: {}
  };

  // Currently opened dropdown
  openMenu: string = '';

  constructor(
    public translate: TranslateService,
    private httpService: HttpserviceService,
    private router: Router,
    private servicelocator: ServiceLocatorService
  ) {

    const locale = localStorage.getItem("locale") || 'en';

    translate.setDefaultLang(locale);
    translate.use(locale);

    // Check current page when component loads
    this.setActiveMenu();

    // Automatically update menu after navigation
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.setActiveMenu();
      });
  }


  // Open / Close Dropdown
  toggleMenu(menu: string) {

    this.openMenu = this.openMenu === menu ? '' : menu;

  }


  // Automatically open dropdown according to current URL
  setActiveMenu() {

    const url = this.router.url.split('?')[0].split('#')[0];

    if (
      url.startsWith('/myprofile') ||
      url === '/changepassword' ||
      url === '/user' ||
      url.startsWith('/userlist')
    ) {

      this.openMenu = 'user';

    } else if (
      url === '/role' ||
      url.startsWith('/rolelist')
    ) {

      this.openMenu = 'role';

    } else if (
      url === '/college' ||
      url.startsWith('/collegelist')
    ) {

      this.openMenu = 'college';

    } else if (
      url === '/student' ||
      url.startsWith('/studentlist')
    ) {

      this.openMenu = 'student';

    } else if (
      url === '/marksheet' ||
      url.startsWith('/marksheetlist') ||
      url === '/course' ||
      url.startsWith('/courselist') ||
      url === '/subject' ||
      url.startsWith('/subjectlist') ||
      url === '/timetable' ||
      url.startsWith('/timetablelist') ||
      url === '/faculty' ||
      url.startsWith('/facultylist')
    ) {

      this.openMenu = 'academic';

    } else {

      this.openMenu = '';

    }
  }


  // Check active route for My Profile
  isCurrentRoute(route: string): boolean {

    const currentUrl = this.router.url.split('?')[0].split('#')[0];

    return currentUrl === route ||
           currentUrl.startsWith(route + '/');

  }


  changeLocale(locale: string) {

    localStorage.setItem("locale", locale);
    this.translate.use(locale);

  }


  isLogin() {

    let check = localStorage.getItem('fname');

    if (check != "null" && check != null) {

      this.form.data.fname = localStorage.getItem("fname");
      this.form.data.role = localStorage.getItem("role");

      return true;

    } else {

      return false;

    }
  }


  logout() {

    this.httpService.get(this.endpoint + 'logout', function (res: any) {
      console.log('Logout API response:', res);
    });

    localStorage.removeItem('fname');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('token');

    this.form.data = {};
    this.openMenu = '';

    this.router.navigateByUrl('/login');

  }


  forward() {

    this.form.data.userId = localStorage.getItem("userId");

    this.servicelocator.forward(
      "/myprofile/" + this.form.data.userId
    );

  }

}
