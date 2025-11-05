let url = require('url');
let adr = 'http://www.company.com:81/a/b/c.html?user=Alice&year=2008#p2';
let q = url.parse(adr, true);
console.log(q);
console.log(q.host);
console.log(q.port);
console.log(q.query);
let qdata=q.query;
console.log(qdata.user);
