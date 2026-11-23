// Registry for built-in course content.
// Unit files call KC.unit(courseId, unitNumber, { notes, cards, quiz, frq })
//   notes: markdown-ish string (see js/md.js)
//   cards: [[front, back], ...]
//   quiz:  [[question, [choices...], correctIndex, explanation], ...]
//   frq:   [[prompt, scoringGuide], ...]
window.KC = {
  courses: [],
  units: {},
  unit(course, n, data) {
    this.units[course + '-' + n] = Object.assign({ course: course, n: n }, data);
  }
};
