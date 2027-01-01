mergeInto(LibraryManager.library, {
  JobsCounterReady: function () {
    window.jobsCounterReady();
  },
  JobsCounterResult: function (id, value) {
    window.jobsCounterResult(id, value);
  }
});
