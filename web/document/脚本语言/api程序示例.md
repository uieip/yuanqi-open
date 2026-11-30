# 一、概述
默认前端数据操作api接口需要用户登录且有权限，可以根据需求自定义api。
- 地址目录：api
- 后端程序扩展名：.html，前端调用扩展名：.json
    如：后台程序api/hello.html，前端调用 http://localhost:8011/api/hello.json

# 二、示例

- hello.html

```html
<script runat="server">
    response.write('{"error":0,"info":"ok"}')
</script>
```

- ab_test_m.html
    可用于前端数据库接口 ajaxUrl 参数。 

```html
<uieip type="reg" value="data"></uieip>
<script runat="server">
    const action = request.param("action");

    // 本接口固定访问的表
    const dbName = "yqbase";
    const tbName = "ab_test_m";

    // let dbName = request.param("dbname");
    // if (!dbName) {
    //     dbName = request.param("dbName");
    // }
    // let tbName = request.param("tbname");
    // if (!tbName) {
    //     tbName = request.param("tbName");
    // }

    let res = {};
    switch (action) {
        case "dbs":
            res = {
                error: 0,
                info: "ok",
                rows: data.dbs(),
            };
            break;

        case "title": {
            let tempno = request.param("tempno");
            tempno = tempno === null ? -1 : parseInt(tempno);
            res = data.title(dbName, tbName, tempno);
            break;
        }

        case "model": {
            let tempno = request.param("tempno");
            tempno = tempno === null ? -1 : parseInt(tempno);
            res = data.model(dbName, tbName, tempno);
            break;
        }

        case "select": {
            const where = request.param("where");
            const order = request.param("order");
            res = data.select(dbName, tbName, where, order);
            break;
        }

        case "paging": {
            let pagesize = request.param("pageSize");
            if (pagesize === null) {
                pagesize = request.param("pagesize");
            }
            pagesize = pagesize === null ? 10 : parseInt(pagesize);

            let pageno = request.param("pageNo");
            if (pageno === null) {
                pageno = request.param("pageno");
            }
            pageno = pageno === null ? 1 : parseInt(pageno);

            const where = request.param("where");
            const order = request.param("order");
            res = data.paging(dbName, tbName, where, order, pagesize, pageno);
            break;
        }

        case "row": {
            const keyid = request.param("keyid");
            const keyval = request.param("keyval");
            res = data.row(dbName, tbName, keyid, keyval);
            break;
        }

        case "foreignkey": {
            let json = request.param("json");
            json = json === null ? [] : JSON.parse(json);
            res = data.foreignkey(json);
            break;
        }

        case "action": {
            let json = request.param("json");
            json = json === null ? [] : JSON.parse(json);
            res = data.action(dbName, tbName, json);
            break;
        }

        default:
            res = {
                error: 1,
                info: `action[${action}] not found`,
            };
            break;
    }

    response.write(JSON.stringify(res));
</script>
```

- cms_mb.html
    cms留言板示例。 
        
```html
<uieip type="reg" value="data,session"></uieip>
<script runat="server">
    /* 
      留言板后台接口
      本接口固定访问的表 
    */
    const dbName = "yqbase";
    const tbName = "cms_mb";

    // 校验规则（与前端表单 pc_mb_inc.html 保持一致）
    const NAME_MIN = 2;
    const NAME_MAX = 50;
    const MSG_MIN = 10;
    const MSG_MAX = 500;
    const PHONE_REG = /^1[3-9]\d{9}$/;

    const action = request.param("action");
    const session_id = session.getSessionId();

    // 取参数：null 转为空串，并去掉首尾空白
    function paramStr(name) {
        const val = request.param(name);
        return val === null ? "" : String(val).trim();
    }

    function fail(info) {
        return {
            error: 1,
            info: info,
        };
    }

    // 当前会话的留言（state=1）
    function getInfo() {
        const where = "c_cookie='" + session_id + "' and state=1";
        return data.select(dbName, tbName, where, "sid");
    }

    // 校验提交内容，返回错误信息；通过时返回空串
    function validate(name, phone, msg) {
        if (name.length < NAME_MIN || name.length > NAME_MAX) {
            return "姓名长度需为" + NAME_MIN + "-" + NAME_MAX + "个字符";
        }
        if (phone && !PHONE_REG.test(phone)) {
            return "请输入正确的11位手机号码";
        }
        if (msg.length < MSG_MIN || msg.length > MSG_MAX) {
            return "留言内容需为" + MSG_MIN + "-" + MSG_MAX + "个字";
        }
        return "";
    }

    // 每个会话只保留一条留言：没有则新增，有则更新
    function submit() {
        const name = paramStr("name");
        const phone = paramStr("phone");
        const msg = paramStr("msg");

        const invalid = validate(name, phone, msg);
        if (invalid) {
            return fail(invalid);
        }

        const info = getInfo();
        if (info.error !== 0) {
            return info;
        }

        const row = {
            name: name,
            phone: phone,
            body: msg,
            state: 1,
            c_cookie: session_id,
        };
        const actions = [];
        if (info.rows.length > 0) {
            // 用 upp_ 只更新传入字段，避免清空 createtime 等其他字段
            row.sid = info.rows[0].sid;
            actions.push({
                action: "upp",
                row: row,
            });
        } else {
            actions.push({
                action: "add",
                row: row,
            });
        }

        return data.action(dbName, tbName, actions);
    }

    function handle() {
        // 无 session 时不能按 c_cookie 区分用户，直接拒绝
        if (!session_id) {
            return fail("会话已失效，请刷新页面后重试");
        }

        switch (action) {
            case "info":
                return getInfo();

            case "submit":
                return submit();

            default:
                return fail("action[" + action + "] not found");
        }
    }

    response.write(JSON.stringify(handle()));
</script>
```