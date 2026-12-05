export function createClient(send = fetch) {
  let token = '';
  async function request(path, method = 'GET', body) {
    const headers = {Accept: 'application/json'};
    if (token) headers.Authorization = 'Bearer ' + token;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await send('/api/' + path, {method, headers, body: JSON.stringify(body),
      redirect: 'error', credentials: 'omit', cache: 'no-store', signal: AbortSignal.timeout(30000)});
    if (response.status === 401) token = '';
    if (response.status === 204) return null;
    const data = await response.json().catch(() => null);
    if (!response.ok || data === null) {
      const validation = response.status === 422 && data?.errors ? Object.values(data.errors).flat().join(' ') : '';
      const status=response.status;
      const key=status===429?'limited':status>=500?'service':
        path==='login' && [401,422].includes(status)?'credentials':
        status===401?'expired':status===422 && /already been taken/.test(validation)?'taken':
        status===422?'invalid':'failed';
      throw Object.assign(new Error(validation || 'Request failed (' + status + ')'), {key});
    }
    return data;
  }
  async function authenticate(path, fields) {
    const result = await request(path, 'POST', fields);
    if (!result.token || !result.user) throw new Error('Invalid authentication response');
    token = result.token;
    return result.user;
  }
  function articlePath(id) {
    if (!/^[1-9]\d*$/.test(String(id))) throw new Error('Invalid local article ID');
    return 'articles/' + id;
  }
  return {
    signedIn: () => Boolean(token),
    login: fields => authenticate('login', fields), register: fields => authenticate('register', fields),
    async logout() { await request('logout', 'POST'); token = ''; },
    user: () => request('user'),
    search(title) {
      title = title.trim();
      if (!title || title.length > 200 || /[\/\\]/.test(title) || ['.', '..'].includes(title)) throw Object.assign(new Error('Invalid search'),{key:'phrase'});
      return request('articles/search/' + encodeURIComponent(title));
    },
    list: (page = 1) => request('articles?per_page=20&page=' + encodeURIComponent(page)),
    show: id => request(articlePath(id)), create: fields => request('articles', 'POST', fields),
    update: (id, fields) => request(articlePath(id), 'PATCH', fields),
    remove: id => request(articlePath(id), 'DELETE'),
    translate: article => request('articles/translate', 'POST', {article})
  };
}
