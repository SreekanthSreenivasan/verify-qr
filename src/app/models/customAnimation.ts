import { AnimationController } from "@ionic/angular";

 export const CustomBackTransition = ((baseEl: any, opts?: any) => { 
  // console.log("opts.enteringEl:"  + opts.enteringEl); //Entering Element - New Page
  // console.log("opts.leavingEl:"  + opts.leavingEl);   //Leaving Element - Current Page
  var anim1 = new AnimationController().create()
    .addElement(opts.leavingEl)
  .duration(200)
  .iterations(1)
  .easing('ease-out')
  .fromTo('transform', 'translateX(0px)', 'translateX(400px)')
  .fromTo('opacity', '1', '0.2');
  var anim2 = new AnimationController().create()
    .addElement(opts.enteringEl)
    .duration(200)
    .iterations(1)
    .easing('ease-out')
    .fromTo('opacity', '0', '1');
   var anim3 = new AnimationController().create()
    .duration(500)
    .direction('alternate')
    .iterations(1)
    .addAnimation([anim1,anim2]);
  return anim3;
})

export const myCustomPageTransition = ((baseEl: any, opts?: any) => { 
  // console.log("opts.enteringEl:"  + opts.enteringEl); //Entering Element - New Page
  // console.log("opts.leavingEl:"  + opts.leavingEl);   //Leaving Element - Current Page
  var anim1 = new AnimationController().create()
    .addElement(opts.leavingEl)
    .duration(200)
  .iterations(1)
  .easing('ease-out')
  .fromTo('opacity', '1', '0.0');
  var anim2 = new AnimationController().create()
    .addElement(opts.enteringEl)
    .duration(200)
    .iterations(1)
    .easing('ease-out')
    .fromTo('transform', 'translateX(400px)', 'translateX(0px)')
    .fromTo('opacity', '0.2', '1');
   var anim3 = new AnimationController().create()
   .duration(500)
    .direction('alternate')
    .iterations(1)
    .addAnimation([anim1,anim2]);
  return anim3;
})
