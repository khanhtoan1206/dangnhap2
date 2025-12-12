$(document).ready(function () { // Khởi tạo jQuery

    const API_URL = "https://6921c4d2512fb4140be148ea.mockapi.io/api/khanhtoan/user";
// Lấy các phần tử HTML
    const $container = $('#container');
    const $signUpButton = $('#signUp');
    const $signInButton = $('#signIn');
    const $registerLink = $('#register-link');

    $signUpButton.on('click', () => $container.addClass('right-panel-active')); //Chuyển sang giao diện đăng ký
    $signInButton.on('click', () => $container.removeClass('right-panel-active')); //Chuyển về giao diện đăng nhập
    $registerLink.on('click', (e) => {
        e.preventDefault(); 
        $container.addClass('right-panel-active');//right-panel-active là class CSS điều khiển hiệu ứng slide.
    });
// Hàm hiện/ẩn mật khẩu
    function handlePasswordToggle($toggleButton, $passwordInput) {
        $toggleButton.on('click', function () {

            const currentType = $passwordInput.attr('type');

            const newType = currentType === 'password' ? 'text' : 'password';
            $passwordInput.attr('type', newType);

            $(this).toggleClass('fa-eye fa-eye-slash');
        });
    }

    handlePasswordToggle($('#toggleSignInPassword'), $('#signInPassword'));
    handlePasswordToggle($('#toggleSignUpPassword'), $('#signUpPassword'));

    $(".sign-up-container form").on("submit", function (e) { // Xử lý ĐĂNG KÝ
        e.preventDefault(); 
// Lấy giá trị nhập
        let name = $(this).find("input[type='text']").val().trim();
        let email = $(this).find("input[type='email']").val().trim();
        let password = $("#signUpPassword").val().trim();

    //Kiểm tra rỗng
        if (!name || !email || !password) {
            alert("Vui lòng điền đầy đủ thông tin!");
            return;
        }
// Kiểm tra trùng email trên MockAPI
        $.get(API_URL, function (users) {
            const isExist = users.some(u => u.email === email);
            if (isExist) {
                alert("Email đã tồn tại! Vui lòng dùng email khác.");
                return;
            }

            $.post(API_URL, {
                name: name,
                email: email,
                password: password,
                createdAt: new Date().toISOString()
            }, function () {

                alert("Đăng ký thành công! Mời bạn đăng nhập.");
                $container.removeClass("right-panel-active");
            });

        });
    });

    $(".sign-in-container form").on("submit", function (e) {
        e.preventDefault();// Xử lý ĐĂNG NHẬP

        let email = $(this).find("input[type='email']").val().trim(); //Lấy email + password
        let password = $("#signInPassword").val().trim();

        if (!email || !password) {
            alert("Nhập đầy đủ Email và Mật khẩu!");
            return;
        }
        $.get(API_URL, function (users) { //Lấy danh sách users từ API
//Tìm user khớp email + password
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                alert("Sai email hoặc mật khẩu!");
                return;
            }
            alert("Đăng nhập thành công! Xin chào " + user.name);
            window.location.href = "index.html";  
        });
    });

});
