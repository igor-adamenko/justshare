window.onload = function() {
	var share = document.getElementById('justshare'),
		links = share.getElementsByTagName('a');

	for (var i = links.length - 1; i >= 0; i--) {
		links[i].href += location.href;
		links[i].onclick = function() {
			popup = window.open(this.href,'','location,width=626,height=436,top=0'); 
			popup.focus(); 
			return false;
		}
	}
}