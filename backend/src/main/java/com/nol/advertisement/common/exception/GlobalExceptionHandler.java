package com.nol.advertisement.common.exception;

import com.nol.advertisement.common.constants.ErrorCodes;
import com.nol.advertisement.common.response.ErrorResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

/**
 * 전역 예외 처리 핸들러
 * 
 * <p>애플리케이션 전역에서 발생하는 예외를 일관된 형식으로 처리합니다.
 * 모든 예외는 ErrorResponse 형식으로 변환되어 클라이언트에 전달됩니다.</p>
 * 
 * @author 과제 제출자
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 비즈니스 예외 처리
     * 
     * <p>BusinessException을 ErrorResponse 형식으로 변환하여 반환합니다.</p>
     * 
     * @param e 발생한 BusinessException
     * @return ErrorResponse를 포함한 ResponseEntity
     */
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleBusinessException(BusinessException e) {
        log.error("BusinessException: {}", e.getMessage(), e);
        ErrorResponse errorResponse = ErrorResponse.builder()
                .success(false)
                .error(ErrorResponse.ErrorDetail.builder()
                        .code(e.getErrorCode())
                        .message(e.getMessage())
                        .build())
                .build();
        return ResponseEntity.status(e.getHttpStatus()).body(errorResponse);
    }

    /**
     * 검증 예외 처리
     * 
     * <p>@Valid 어노테이션으로 인한 검증 실패 시 발생하는 예외를 처리합니다.
     * 필드별 에러 메시지를 details에 포함하여 반환합니다.</p>
     * 
     * @param e 발생한 MethodArgumentNotValidException
     * @return ErrorResponse를 포함한 ResponseEntity
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationException(MethodArgumentNotValidException e) {
        log.error("ValidationException: {}", e.getMessage());
        Map<String, String> errors = new HashMap<>();
        e.getBindingResult().getAllErrors().forEach(error -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        ErrorResponse errorResponse = ErrorResponse.builder()
                .success(false)
                .error(ErrorResponse.ErrorDetail.builder()
                        .code(ErrorCodes.VALIDATION_ERROR)
                        .message("입력값 검증에 실패했습니다.")
                        .details(errors)
                        .build())
                .build();
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(errorResponse);
    }

    /**
     * 기타 예외 처리
     * 
     * <p>처리되지 않은 모든 예외를 처리합니다.
     * 예상치 못한 예외이므로 로그를 남기고 일반적인 에러 메시지를 반환합니다.</p>
     * 
     * @param e 발생한 Exception
     * @return ErrorResponse를 포함한 ResponseEntity
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleException(Exception e) {
        log.error("UnexpectedException: {}", e.getMessage(), e);
        ErrorResponse errorResponse = ErrorResponse.builder()
                .success(false)
                .error(ErrorResponse.ErrorDetail.builder()
                        .code(ErrorCodes.INTERNAL_SERVER_ERROR)
                        .message("서버 내부 오류가 발생했습니다.")
                        .build())
                .build();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
    }
}

