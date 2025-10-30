function keepSupabaseActive() {
  // ▼▼▼ あなたのSupabase情報を設定してください ▼▼▼

  // 1. SupabaseのプロジェクトID
  const projectId = "YOUR_PROJECT_ID";

  // 2. Supabaseの "anon key"
  const anonKey = "YOUR_ANON_KEY";

  // 3. プロジェクトに存在する適当なテーブル名 (例: 'profiles', 'test' など)
  const tableName = "YOUR_TABLE_NAME";

  // ▲▲▲ 設定はここまで ▲▲▲

  // -----------------------------------------------

  const url = `https://${projectId}.supabase.co/rest/v1/${tableName}?select=*&limit=1`;

  const options = {
    method: "get",
    headers: {
      apikey: anonKey, // apikey
      Authorization: `Bearer ${anonKey}`, // Authorizationヘッダー
    },
    muteHttpExceptions: true, // HTTPエラー(404等)が起きてもスクリプトを停止させない
  };

  try {
    // 実際にリクエストを送信
    const response = UrlFetchApp.fetch(url, options);
    const statusCode = response.getResponseCode();
    const responseText = response.getContentText();

    // 実行ログに結果を残す (例: 200 なら成功)
    Logger.log(`Supabase Ping Result: Status Code ${statusCode}`);

    if (statusCode >= 200 && statusCode < 300) {
      // 成功時
      Logger.log(
        `Response (first 100 chars): ${responseText.substring(0, 100)}`
      );
    } else {
      // Supabase APIからのエラー時 (例: 404 Not Found, 401 Unauthorized など)
      // muteHttpExceptions: true のため、catchではなくこちらで処理される
      Logger.log(`Supabase API Error: ${responseText}`);
    }
  } catch (e) {
    // ネットワークエラーやDNS解決失敗などの場合
    Logger.log(`Supabase Ping Failed (Network/Fetch Error): ${e.message}`);
  }
}
