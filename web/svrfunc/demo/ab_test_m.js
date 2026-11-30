include("demo/ab_test_m_include.js");

//page_callback 为回调函数
function action(jsons, userid, username) {
    let rows = [];

    function finish(error, info) {
        page_callback({
            error: error,
            info: info,
            rows: error == 0 ? rows : []
        });
    }

    function pushResult(res) {
        rows.push(res.error == 0 ? res.rows[0] : res);
    }

    function run(index) {
        if (index >= jsons.length) {
            finish(0, "success");
            return;
        }

        var json = jsons[index];
        try {
            if (json.action == "add" || json.action == "upp" || json.action == "del") {
                test_fun[json.action](json.row, userid, username, function (res) {
                    pushResult(res);
                    run(index + 1);
                });
            } else {
                pushResult(data.action(_dbName, _vName, [json]));
                run(index + 1);
            }
        }
        catch (e) {
            finish(9, e.message);
        }
    }

    run(0);
}