function keepSupabaseActive() {
  // ▼▼▼ あなたのSupabase情報を設定してください ▼▼▼

  // 1. SupabaseのプロジェクトID
  var projectId = "YOUR_PROJECT_ID";

  // 2. Supabaseの "anon key"
  var anonKey = "YOUR_ANON_KEY";

  // 3. プロジェクトに存在する適当なテーブル名 (例: 'profiles', 'test' など)
  var tableName = "YOUR_TABLE_NAME";

  // ▲▲▲ 設定はここまで ▲▲▲

  // -----------------------------------------------

  var url =
    "https://" +
    projectId +
    ".supabase.co/rest/v1/" +
    tableName +
    "?select=*&limit=1";

  // Supabaseに必要なヘッダー情報
  var options = {
    method: "get",
    headers: {
      apikey: anonKey, // apikey
      Authorization: "Bearer " + anonKey, // Authorizationヘッダー
    },
    muteHttpExceptions: true, // HTTPエラー(404等)が起きてもスクリプトを停止させない
  };

  try {
    // 実際にリクエストを送信
    var response = UrlFetchApp.fetch(url, options);

    // 実行ログに結果を残す (例: 200 なら成功)
    Logger.log(
      "Supabase Ping Result: Status Code " + response.getResponseCode()
    );
    Logger.log(
      "Response (first 100 chars): " +
        response.getContentText().substring(0, 100)
    );
  } catch (e) {
    // ネットワークエラーなどの場合
    Logger.log("Supabase Ping Failed: " + e);
  }
}
