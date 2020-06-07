$(function () {
  var tasks = [],
    filter = 'all';
  function render() {
    var list = $('#list').empty();
    tasks.forEach(function (t, i) {
      if (filter === 'active' && t.done) return;
      if (filter === 'done' && !t.done) return;
      var li = $('<li>').toggleClass('done', t.done);
      var cb = $('<input type="checkbox">')
        .prop('checked', t.done)
        .on('change', function () {
          t.done = this.checked;
          render();
        });
      var sp = $('<span>').text(t.text);
      var del = $('<button class="del">')
        .html('&times;')
        .on('click', function () {
          tasks.splice(i, 1);
          render();
        });
      list.append(li.append(cb, sp, del));
    });
    $('#left').text(
      tasks.filter(function (t) {
        return !t.done;
      }).length
    );
  }
  $('#new').on('submit', function (e) {
    e.preventDefault();
    var v = $('#task').val().trim();
    if (!v) return;
    tasks.push({ text: v, done: false });
    $('#task').val('');
    render();
  });
  $('.filters button').on('click', function () {
    filter = $(this).data('f');
    $('.filters button').removeClass('on');
    $(this).addClass('on');
    render();
  });
  render();
});
