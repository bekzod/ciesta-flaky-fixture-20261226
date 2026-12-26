#[test]
fn rust_rerun() {
    assert_ne!(std::env::var("GITHUB_RUN_ATTEMPT").as_deref(), Ok("1"));
}

#[test]
fn rust_control() {}
