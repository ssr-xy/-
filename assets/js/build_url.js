// 防红链接生成函数
// 功能：将用户输入的目标URL转换为防红跳转链接
// 原理：生成的链接格式为 当前域名/api/?url=目标URL
function build_url(){
    var url = encodeURI(decodeURI(document.querySelector('#url').value));
    if (url === "" || url.indexOf("http") === -1){
        document.getElementById("b_url").innerHTML=`输入的不是链接或者未加http请求头！`;
    }
    else {
        url = document.location.href + "api/?url=" + url;
        document.getElementById("b_url").innerHTML=`<a href=${url} target='_blank'>${url}</a>`;
    }
}
