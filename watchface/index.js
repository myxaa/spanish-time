import * as hmUI from "@zos/ui";
import { log as Logger } from "@zos/utils";
import { px } from "@zos/utils";
import { getDeviceInfo, SCREEN_SHAPE_SQUARE } from '@zos/device'
import { Time } from "@zos/sensor";
import { timeToSpanish } from "./timeToSpanish";

const logger = Logger.getLogger("helloworld");


const {
  width: DEVICE_WIDTH,
  height: DEVICE_HEIGHT
} = getDeviceInfo();


const timeSensor = new Time();


WatchFace({
  onInit() {
    logger.log('index page.js on init invoke');
    logger.debug("page build invoked");
  },

  build() {
    logger.log('index page.js on build invoke');


    // Get Spanish text
    const padding = 0;
    const TEXT_STYLE = {
      text: "hola",
      x: px(padding),
      y: px(padding),
      w: DEVICE_WIDTH - px(2 * padding),
      h: DEVICE_HEIGHT - px(2 * padding),
      color: 0xffffff,
      text_size: px(83),
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text_style: hmUI.text_style.WRAP,
    };

    this.mainWidget = hmUI.createWidget(hmUI.widget.TEXT, TEXT_STYLE);


    // When the minute changes, update the digital time widget.
    timeSensor.onPerMinute(this.update_time.bind(this));
  },

  update_time() {
    if (!this.mainWidget) {
      return;
    }
    // Get current time using sensor
    this.mainWidget.setProperty(hmUI.prop.TEXT,
      timeToSpanish(timeSensor.getHours(), timeSensor.getMinutes()));
  },

  onDestroy() {
    logger.log('index page.js on destroy invoke');
  },
});