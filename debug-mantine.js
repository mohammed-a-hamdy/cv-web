const core = require('@mantine/core');
console.log('Is Timeline.Item defined?', !!(core.Timeline && core.Timeline.Item));
console.log('Is TimelineItem exported?', !!core.TimelineItem);
console.log('Timeline keys:', Object.keys(core.Timeline || {}));

