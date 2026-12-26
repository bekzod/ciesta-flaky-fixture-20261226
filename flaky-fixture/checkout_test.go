package fixture

import (
	"os"
	"testing"
)

func TestGoRerun(t *testing.T) {
	if os.Getenv("GITHUB_RUN_ATTEMPT") == "1" {
		t.Fatal("intentional first attempt failure")
	}
}

func TestGoJobRecovery(t *testing.T) {
	if os.Getenv("GITHUB_RUN_ATTEMPT") != "1" {
		t.Skip("no named pass on the rerun")
	}
	t.Fatal("intentional first attempt failure")
}

func TestGoControl(t *testing.T) {}
