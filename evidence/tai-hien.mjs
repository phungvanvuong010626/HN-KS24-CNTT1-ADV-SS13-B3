// Tự tái hiện các phát hiện của reviewer. Cách chạy: node evidence/tai-hien.mjs
import {startServer} from '../tests/server-helper.js';

const send = (api, path, method, body) => api(path, {method, body: JSON.stringify(body)});
const booking = {roomId: 1, owner: 'Nam', title: 'Lịch sẽ hủy', date: '2030-05-06', startTime: '09:00', endTime: '10:00'};
const {api, stop} = await startServer();
const slots = async () => JSON.stringify((await api('/api/rooms?date=2030-05-06')).body[0].bookedSlots);

console.log('#1 Khung giờ của lịch đã hủy');
console.log('  đặt lịch   ->', (await send(api, '/api/bookings', 'POST', booking)).status, '| bookedSlots:', await slots());
const {id} = (await api('/api/bookings')).body.find((item) => item.title === booking.title);
console.log('  hủy lịch   ->', (await send(api, `/api/bookings/${id}/cancel`, 'PATCH', {})).status, '| bookedSlots:', await slots());

console.log('#3 Bỏ trống ngày ở màn Phòng họp');
console.log('  GET /api/rooms?date= ->', JSON.stringify((await api('/api/rooms?date=')).body[0]));

console.log('#4 Hủy lần hai một lịch đã hủy');
console.log('  ->', JSON.stringify((await send(api, `/api/bookings/${id}/cancel`, 'PATCH', {})).body));

console.log('#2a roomId sai kiểu (true)');
try {
  console.log('  ->', (await send(api, '/api/bookings', 'POST', {...booking, roomId: true})).status);
} catch (error) {
  console.log('  -> mất kết nối:', error.cause?.code || error.message);
}
try {
  console.log('  health sau đó ->', (await api('/api/health')).status);
} catch (error) {
  console.log('  health sau đó -> server đã chết:', error.cause?.code || error.message);
}
await stop();
