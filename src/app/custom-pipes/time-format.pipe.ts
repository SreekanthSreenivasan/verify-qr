import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'timeFormat',
    standalone: false
})
export class TimeFormatPipe implements PipeTransform {

  transform(time: string): unknown {
    if (time != null && time != '') {
      if (time.includes('T')) {
        let newDate = new Date(time)
        return newDate.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit" }).replace('AM', 'ص').replace('PM', 'م');
      }
      else if (time.includes(':')) {
        let DateList = time.split(':')
        let newDate = new Date(0, 0, 0, Number.parseInt(DateList[0]), Number.parseInt(DateList[1]), Number.parseInt(DateList[2]))
        return newDate.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit" }).replace('AM', 'ص').replace('PM', 'م');
      }
      else {
        let newDate = new Date(0, 0, 0, Number.parseInt(time.slice(0, 2)), Number.parseInt(time.slice(2, 4)), Number.parseInt(time.slice(4, 6)))
        return newDate.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit" }).replace('AM', 'ص').replace('PM', 'م');;
      }
    }
    else {
      return ''
    }


  }
}
