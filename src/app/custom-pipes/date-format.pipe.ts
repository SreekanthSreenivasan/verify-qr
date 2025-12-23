import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'dateFormat',
    standalone: false
})
export class DateFormatPipe implements PipeTransform {

  transform(date: string) {
    if (date != null && date != '') {
      if (typeof date === 'string') {
        var parsedDate = new Date(parseInt(date.substr(0, 4)),
          parseInt(date.substr(4, 2)) - 1,
          parseInt(date.substr(6, 2)));
        return new Date(parsedDate.getTime() - parsedDate.getTimezoneOffset() * 60 * 1000).toISOString().split('T')[0]
      } else {
        return ''
      }
    }
  }
  getAge(dateS:string) {
    let dateString =  this.transform(dateS)
  
    var birthDate = new Date(dateString);
    // let timeDiff = Math.abs(Date.now() - birthDate.getTime());
    // return Math.floor((timeDiff / (1000 * 3600 * 24))/365.25);
    var currentYear = new Date().getFullYear();
    let timeDiff = Math.abs(currentYear - birthDate.getFullYear());
    return timeDiff;

}
Timetransform(time) {
  if (time != null && time != '') {
    if (typeof time === 'string') {
      let datetime = time.substr(0, 2)
      let datetime2 = time.substr(2, 2)
      let datetime3 = time.substr(4, 2);
      return datetime + ":" + datetime2 + ":" + datetime3;
    } else {
      return ''
    }
  }

}

}
