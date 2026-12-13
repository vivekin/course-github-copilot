
function queryLabels() {
    return document.querySelectorAll('label');
}


window.onload = function() {
    // query for all html label tags
    var labels = queryLabels();
    console.log(labels);
};