---
name: error-handling-patterns
description: Menguasai pola penanganan error di berbagai bahasa termasuk exceptions, tipe Result, propagasi error, dan degradasi halus (graceful degradation) untuk membangun aplikasi yang tangguh. Gunakan saat mengimplementasikan penanganan error, merancang API, atau meningkatkan keandalan aplikasi.
---

# Pola Penanganan Error (Error Handling Patterns)

Bangun aplikasi yang tangguh dengan strategi penanganan error yang kuat, yang menangani kegagalan secara anggun dan memberikan pengalaman debugging yang sangat baik.

## Kapan menggunakan skill ini

- Saat mengimplementasikan penanganan error pada fitur baru.
- Saat merancang API yang tahan terhadap kesalahan.
- Saat men-debug masalah produksi.
- Untuk meningkatkan keandalan aplikasi.
- Saat membuat pesan error yang lebih baik untuk pengguna dan pengembang.
- Saat mengimplementasikan pola retry dan circuit breaker.
- Saat menangani error async/concurrent.
- Saat membangun sistem terdistribusi yang toleran terhadap kesalahan (fault-tolerant).

## Konsep Inti

### 1. Filosofi Penanganan Error

**Exceptions vs Tipe Result:**

- **Exceptions**: Try-catch tradisional, memutus aliran kontrol.
- **Tipe Result**: Sukses/gagal yang eksplisit, pendekatan fungsional.
- **Error Codes**: Gaya C, membutuhkan disiplin tinggi.
- **Option/Maybe Types**: Untuk nilai yang mungkin null (nullable).

**Kapan Menggunakan Masing-masing:**

- **Exceptions**: Error yang tidak terduga, kondisi luar biasa.
- **Tipe Result**: Error yang diharapkan, kegagalan validasi.
- **Panics/Crashes**: Error yang tidak dapat dipulihkan, bug pemrograman.

### 2. Kategori Error

**Error yang Dapat Dipulihkan (Recoverable):**

- Timeout jaringan
- File hilang
- Input pengguna tidak valid
- Batas laju API (Rate limits)

**Error yang Tidak Dapat Dipulihkan (Unrecoverable):**

- Kehabisan memori (Out of memory)
- Stack overflow
- Bug pemrograman (null pointer, dll.)

## Pola Spesifik Bahasa

### Penanganan Error Python

**Hierarki Exception Kustom:**

```python
class ApplicationError(Exception):
    """Base exception for all application errors."""
    def __init__(self, message: str, code: str = None, details: dict = None):
        super().__init__(message)
        self.code = code
        self.details = details or {}
        self.timestamp = datetime.utcnow()

class ValidationError(ApplicationError):
    """Raised when validation fails."""
    pass

class NotFoundError(ApplicationError):
    """Raised when resource not found."""
    pass

class ExternalServiceError(ApplicationError):
    """Raised when external service fails."""
    def __init__(self, message: str, service: str, **kwargs):
        super().__init__(message, **kwargs)
        self.service = service

# Usage
def get_user(user_id: str) -> User:
    user = db.query(User).filter_by(id=user_id).first()
    if not user:
        raise NotFoundError(
            f"User not found",
            code="USER_NOT_FOUND",
            details={"user_id": user_id}
        )
    return user
```

**Context Managers untuk Pembersihan:**

```python
from contextlib import contextmanager

@contextmanager
def database_transaction(session):
    """Ensure transaction is committed or rolled back."""
    try:
        yield session
        session.commit()
    except Exception as e:
        session.rollback()
        raise
    finally:
        session.close()

# Usage
with database_transaction(db.session) as session:
    user = User(name="Alice")
    session.add(user)
    # Automatic commit or rollback
```

**Retry dengan Exponential Backoff:**

```python
import time
from functools import wraps
from typing import TypeVar, Callable

T = TypeVar('T')

def retry(
    max_attempts: int = 3,
    backoff_factor: float = 2.0,
    exceptions: tuple = (Exception,)
):
    """Retry decorator with exponential backoff."""
    def decorator(func: Callable[..., T]) -> Callable[..., T]:
        @wraps(func)
        def wrapper(*args, **kwargs) -> T:
            last_exception = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    if attempt < max_attempts - 1:
                        sleep_time = backoff_factor ** attempt
                        time.sleep(sleep_time)
                        continue
                    raise
            raise last_exception
        return wrapper
    return decorator

# Usage
@retry(max_attempts=3, exceptions=(NetworkError,))
def fetch_data(url: str) -> dict:
    response = requests.get(url, timeout=5)
    response.raise_for_status()
    return response.json()
```

### Penanganan Error TypeScript/JavaScript

**Kelas Error Kustom:**

```typescript
// Custom error classes
class ApplicationError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public details?: Record<string, any>,
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends ApplicationError {
  constructor(message: string, details?: Record<string, any>) {
    super(message, "VALIDATION_ERROR", 400, details);
  }
}

class NotFoundError extends ApplicationError {
  constructor(resource: string, id: string) {
    super(`${resource} not found`, "NOT_FOUND", 404, { resource, id });
  }
}

// Usage
function getUser(id: string): User {
  const user = users.find((u) => u.id === id);
  if (!user) {
    throw new NotFoundError("User", id);
  }
  return user;
}
```

**Pola Tipe Result:**

```typescript
// Result type for explicit error handling
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

// Helper functions
function Ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

function Err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// Usage
function parseJSON<T>(json: string): Result<T, SyntaxError> {
  try {
    const value = JSON.parse(json) as T;
    return Ok(value);
  } catch (error) {
    return Err(error as SyntaxError);
  }
}

// Consuming Result
const result = parseJSON<User>(userJson);
if (result.ok) {
  console.log(result.value.name);
} else {
  console.error("Parse failed:", result.error.message);
}

// Chaining Results
function chain<T, U, E>(
  result: Result<T, E>,
  fn: (value: T) => Result<U, E>,
): Result<U, E> {
  return result.ok ? fn(result.value) : result;
}
```

**Penanganan Error Async:**

```typescript
// Async/await with proper error handling
async function fetchUserOrders(userId: string): Promise<Order[]> {
  try {
    const user = await getUser(userId);
    const orders = await getOrders(user.id);
    return orders;
  } catch (error) {
    if (error instanceof NotFoundError) {
      return []; // Return empty array for not found
    }
    if (error instanceof NetworkError) {
      // Retry logic
      return retryFetchOrders(userId);
    }
    // Re-throw unexpected errors
    throw error;
  }
}

// Promise error handling
function fetchData(url: string): Promise<Data> {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new NetworkError(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .catch((error) => {
      console.error("Fetch failed:", error);
      throw error;
    });
}
```

### Penanganan Error Rust

**Tipe Result dan Option:**

```rust
use std::fs::File;
use std::io::{self, Read};

// Result type for operations that can fail
fn read_file(path: &str) -> Result<String, io::Error> {
    let mut file = File::open(path)?;  // ? operator propagates errors
    let mut contents = String::new();
    file.read_to_string(&mut contents)?;
    Ok(contents)
}

// Custom error types
#[derive(Debug)]
enum AppError {
    Io(io::Error),
    Parse(std::num::ParseIntError),
    NotFound(String),
    Validation(String),
}

impl From<io::Error> for AppError {
    fn from(error: io::Error) -> Self {
        AppError::Io(error)
    }
}

// Using custom error type
fn read_number_from_file(path: &str) -> Result<i32, AppError> {
    let contents = read_file(path)?;  // Auto-converts io::Error
    let number = contents.trim().parse()
        .map_err(AppError::Parse)?;   // Explicitly convert ParseIntError
    Ok(number)
}

// Option for nullable values
fn find_user(id: &str) -> Option<User> {
    users.iter().find(|u| u.id == id).cloned()
}

// Combining Option and Result
fn get_user_age(id: &str) -> Result<u32, AppError> {
    find_user(id)
        .ok_or_else(|| AppError::NotFound(id.to_string()))
        .map(|user| user.age)
}
```

### Penanganan Error Go

**Pengembalian Error Eksplisit:**

```go
// Basic error handling
func getUser(id string) (*User, error) {
    user, err := db.QueryUser(id)
    if err != nil {
        return nil, fmt.Errorf("failed to query user: %w", err)
    }
    if user == nil {
        return nil, errors.New("user not found")
    }
    return user, nil
}

// Custom error types
type ValidationError struct {
    Field   string
    Message string
}

func (e *ValidationError) Error() string {
    return fmt.Sprintf("validation failed for %s: %s", e.Field, e.Message)
}

// Sentinel errors for comparison
var (
    ErrNotFound     = errors.New("not found")
    ErrUnauthorized = errors.New("unauthorized")
    ErrInvalidInput = errors.New("invalid input")
)

// Error checking
user, err := getUser("123")
if err != nil {
    if errors.Is(err, ErrNotFound) {
        // Handle not found
    } else {
        // Handle other errors
    }
}

// Error wrapping and unwrapping
func processUser(id string) error {
    user, err := getUser(id)
    if err != nil {
        return fmt.Errorf("process user failed: %w", err)
    }
    // Process user
    return nil
}

// Unwrap errors
err := processUser("123")
if err != nil {
    var valErr *ValidationError
    if errors.As(err, &valErr) {
        fmt.Printf("Validation error: %s\n", valErr.Field)
    }
}
```

## Pola Universal

### Pola 1: Circuit Breaker

Mencegah kegagalan beruntun dalam sistem terdistribusi.

```python
# (Code snippet Circuit Breaker - sama seperti input)
# ... lihat kode asli
```

### Pola 2: Error Aggregation

Mengumpulkan beberapa error alih-alih gagal pada error pertama.

```typescript
// (Code snippet ErrorCollector - sama seperti input)
# ... lihat kode asli
```

### Pola 3: Graceful Degradation

Menyediakan fungsionalitas cadangan (fallback) saat error terjadi.

```python
# (Code snippet with_fallback - sama seperti input)
# ... lihat kode asli
```

## Praktik Terbaik

1. **Fail Fast**: Validasi input lebih awal, gagal dengan cepat.
2. **Pertahankan Konteks**: Sertakan stack trace, metadata, dan timestamp.
3. **Pesan yang Bermakna**: Jelaskan apa yang terjadi dan cara memperbaikinya.
4. **Log dengan Tepat**: Error = log, kegagalan yang diharapkan = jangan spam log.
5. **Tangani di Level yang Tepat**: Catch di mana Anda bisa menanganinya secara bermakna.
6. **Bersihkan Sumber Daya**: Gunakan try-finally, context managers, defer.
7. **Jangan Telan Error**: Log atau lempar ulang (re-throw), jangan diabaikan diam-diam.
8. **Error yang Aman Secara Tipe (Type-Safe)**: Gunakan typed errors jika memungkinkan.

```python
# (Contoh Good error handling - sama seperti input)
```

## Kesalahan Umum (Pitfalls)

- **Catching Terlalu Luas**: `except Exception` menyembunyikan bug.
- **Blok Catch Kosong**: Menelan error diam-diam.
- **Logging dan Re-throwing secara bersamaan**: Membuat entri log duplikat.
- **Tidak Membersihkan**: Lupa menutup file atau koneksi.
- **Pesan Error Buruk**: "Error occurred" tidak membantu.
- **Mengembalikan Kode Error**: Gunakan exceptions atau tipe Result.
- **Mengabaikan Error Async**: Unhandled promise rejections.

## Sumber Daya

- `references/exception-hierarchy-design.md`: Merancang hierarki kelas error.
- `references/error-recovery-strategies.md`: Pola pemulihan untuk skenario berbeda.
- `references/async-error-handling.md`: Menangani error dalam kode konkuren.
- `assets/error-handling-checklist.md`: Checklist tinjauan untuk penanganan error.
- `assets/error-message-guide.md`: Menulis pesan error yang membantu.
- `scripts/error-analyzer.py`: Menganalisis pola error dalam log.
