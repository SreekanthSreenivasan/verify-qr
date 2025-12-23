import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'age',
    standalone: false
})
export class AgePipe implements PipeTransform {
  transform(dob: string) {
    if (dob != null && dob != '') {
      if (typeof dob === 'string') {
        //   var parsedDate = new Date(parseInt(date.substr(0,4)), 
        // parseInt(date.substr(4,2)) - 1, 
        // parseInt(date.substr(6,2)));
        // return new Date(parsedDate.getTime() - parsedDate.getTimezoneOffset() * 60 * 1000).toISOString().split('T')[0]
        var age;
        var dateObject = new Date(+dob.substring(0, 4), parseInt(dob.substring(4, 6)) - 1, +dob.substring(6, 8));
        if (dob) {
          var timeDiff = Math.abs(Date.now() - new Date(dateObject).getTime());
          age = Math.floor(timeDiff / (1000 * 3600 * 24) / 365.25);
        }
        return age;
      } else {
        return ''
      }
    }
  }
}
