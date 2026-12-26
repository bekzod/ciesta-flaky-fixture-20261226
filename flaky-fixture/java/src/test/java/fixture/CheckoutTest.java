package fixture;

import java.util.concurrent.atomic.AtomicInteger;
import org.junit.Test;
import static org.junit.Assert.assertEquals;

public class CheckoutTest {
    private static final AtomicInteger attempts = new AtomicInteger();

    @Test public void javaSurefireRetry() {
        assertEquals(2, attempts.incrementAndGet());
    }

    @Test public void javaSurefireControl() {
        assertEquals(4, 2 + 2);
    }
}
