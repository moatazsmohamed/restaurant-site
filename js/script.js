// Navbar collapse toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('nav-toggle');
  var collapsable = document.getElementById('collapsable-nav');
  if (toggle && collapsable) {
    toggle.addEventListener('click', function () {
      collapsable.classList.toggle('in');
    });
  }
});

// Build the menu categories tiles
function loadMenuCategories(selector) {
  loadJSON('data/menu-categories.json', function (categories) {
    var holder = document.querySelector(selector);
    if (!holder) return;
    var html = '';
    categories.forEach(function (c) {
      html += '<div class="col-md-3 col-sm-6 col-xs-12">' +
              '<a href="menu.html?category=' + encodeURIComponent(c.short_name) + '">' +
              '<h3>' + c.name + '</h3>' +
              '<div class="category-note">' + (c.special_instructions || '') + '</div>' +
              '</a></div>';
    });
    holder.innerHTML = html;
  }, function () {
    var holder = document.querySelector(selector);
    if (holder) holder.innerHTML = '<p class="text-danger">Could not load categories.</p>';
  });
}
